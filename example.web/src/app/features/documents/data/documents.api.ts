import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '@core/api/api.service';
import { SKIP_ERROR_NOTIFICATION } from '@core/interceptors/error.interceptor';
import { SKIP_LOADING } from '@core/interceptors/loading.interceptor';
import { ApprovalDocument, Decision } from './document.model';

@Injectable({ providedIn: 'root' })
export class DocumentsApi {
  private readonly api = inject(ApiService);

  list(): Observable<ApprovalDocument[]> {
    return this.api.get<ApprovalDocument[]>('documents');
  }

  create(itemId: number): Observable<ApprovalDocument> {
    const context = new HttpContext().set(SKIP_ERROR_NOTIFICATION, true).set(SKIP_LOADING, true);
    return this.api.post<ApprovalDocument>('documents', { itemId }, context);
  }

  decide(decision: Decision, ids: readonly number[], reason: string): Observable<ApprovalDocument[]> {
    const context = new HttpContext().set(SKIP_ERROR_NOTIFICATION, true).set(SKIP_LOADING, true);
    return this.api.post<ApprovalDocument[]>(`documents/${decision}`, { ids, reason }, context);
  }
}
