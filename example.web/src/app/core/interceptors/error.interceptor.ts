import { HttpContextToken, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { ApiError } from '@core/models/api-error.model';
import { NotificationService } from '@shared/notification';

export const SKIP_ERROR_NOTIFICATION = new HttpContextToken<boolean>(() => false);

const STATUS_MESSAGES: Record<number, string> = {
  0: 'Cannot reach the server.',
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  500: 'Internal Server Error',
};

type ErrorBody = {
  title?: string;
  detail?: string;
  message?: string;
  Message?: string;
  errors?: Record<string, string[]>;
} | null;

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notification = inject(NotificationService);

  return next(req).pipe(
    catchError((err: unknown) => {
      if (!(err instanceof HttpErrorResponse)) {
        return throwError(() => err);
      }

      const body = (typeof err.error === 'object' ? err.error : null) as ErrorBody;
      const apiError: ApiError = {
        status: err.status,
        message:
          body?.detail ??
          body?.message ??
          body?.Message ??
          body?.title ??
          STATUS_MESSAGES[err.status] ??
          `Error Code: ${err.status}`,
        errors: body?.errors,
      };

      console.error(`[HTTP ${apiError.status}] ${req.method} ${req.urlWithParams}`, apiError);
      if (!req.context.get(SKIP_ERROR_NOTIFICATION)) {
        notification.error(apiError.message, 'Error');
      }
      return throwError(() => apiError);
    }),
  );
};
