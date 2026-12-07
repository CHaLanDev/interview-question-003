import { HttpContext } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiService } from '@core/api/api.service';
import { SKIP_ERROR_NOTIFICATION } from '@core/interceptors/error.interceptor';
import { SKIP_LOADING } from '@core/interceptors/loading.interceptor';
import { Item, SaveItem } from './item.model';

@Injectable({ providedIn: 'root' })
export class ItemsApi {
  private readonly api = inject(ApiService);

  list(activeOnly = false): Observable<Item[]> {
    return this.api.get<Item[]>('items', { activeOnly });
  }

  save(id: number | null, item: SaveItem): Observable<Item> {
    const context = new HttpContext().set(SKIP_ERROR_NOTIFICATION, true).set(SKIP_LOADING, true);
    return id === null
      ? this.api.post<Item>('items', item, context)
      : this.api.put<Item>(`items/${id}`, item, context);
  }
}
