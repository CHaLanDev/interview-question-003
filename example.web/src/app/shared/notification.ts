import { Injectable, inject } from '@angular/core';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly notification = inject(NzNotificationService);

  success(message: string, title = 'Success'): void {
    this.notification.success(title, message, { nzDuration: 3000 });
  }

  error(message: string, title = 'Error'): void {
    this.notification.error(title, message, { nzDuration: 5000 });
  }

  warning(message: string, title = 'Warning'): void {
    this.notification.warning(title, message, { nzDuration: 5000 });
  }

  info(message: string, title = 'Info'): void {
    this.notification.info(title, message, { nzDuration: 3000 });
  }
}
