import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { finalize } from 'rxjs';

import { LanguageService } from '@core/i18n/language.service';
import { TslPipe, provideTranslationScope } from '@core/i18n/tsl.pipe';
import { ApiError } from '@core/models/api-error.model';
import { Item } from '@features/items/data/item.model';
import { ItemsApi } from '@features/items/data/items.api';
import { AppGridComponent } from '@shared/components/app-grid/app-grid.component';
import { NotificationService } from '@shared/notification';
import { documentColumns } from '../../data/document-columns';
import { ApprovalDocument } from '../../data/document.model';
import { DocumentsApi } from '../../data/documents.api';

const SCOPE = 'documents';

@Component({
  selector: 'app-document-request',
  imports: [FormsModule, NzButtonModule, NzModalModule, NzSelectModule, AppGridComponent, TslPipe],
  providers: [provideTranslationScope(SCOPE)],
  templateUrl: './document-request.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentRequestPage implements OnInit {
  private readonly api = inject(DocumentsApi);
  private readonly itemsApi = inject(ItemsApi);
  private readonly language = inject(LanguageService);
  private readonly notification = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly documents = signal<ApprovalDocument[]>([]);
  readonly loading = signal(false);
  readonly pageIndex = signal(1);

  readonly items = signal<Item[]>([]);
  readonly itemsLoading = signal(false);
  readonly itemId = signal<number | null>(null);

  readonly adding = signal(false);
  readonly saving = signal(false);

  readonly columns = documentColumns((key) => this.t(key));

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api
      .list()
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({ next: (docs) => this.documents.set(docs), error: () => this.documents.set([]) });
  }

  open(): void {
    this.itemId.set(null);
    this.adding.set(true);
    this.loadItems();
  }

  close(): void {
    if (!this.saving()) {
      this.adding.set(false);
    }
  }

  add(): void {
    const itemId = this.itemId();
    if (itemId === null || this.saving()) {
      return;
    }

    this.saving.set(true);
    this.api
      .create(itemId)
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (created) => {
          this.notification.success(this.t('AddedDone').replace('{title}', () => created.title), this.t('SuccessTitle'));
          this.adding.set(false);
          this.pageIndex.set(1);
          this.load();
        },
        error: (error: ApiError) => {
          if (error.status === 400) {
            this.notification.warning(this.t('ItemUnavailable'), this.t('WarningTitle'));
            this.itemId.set(null);
            this.loadItems();
          } else {
            this.notification.error(error.message, this.t('ErrorTitle'));
          }
        },
      });
  }

  private loadItems(): void {
    this.itemsLoading.set(true);
    this.itemsApi
      .list(true)
      .pipe(
        finalize(() => this.itemsLoading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({ next: (items) => this.items.set(items), error: () => this.items.set([]) });
  }

  private t(key: string): string {
    return this.language.translate(key, SCOPE);
  }
}
