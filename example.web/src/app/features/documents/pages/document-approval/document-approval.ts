import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { finalize } from 'rxjs';

import { LanguageService } from '@core/i18n/language.service';
import { TslPipe, provideTranslationScope } from '@core/i18n/tsl.pipe';
import { ApiError } from '@core/models/api-error.model';
import { AppGridComponent } from '@shared/components/app-grid/app-grid.component';
import { AppGridColumn } from '@shared/components/app-grid/app-grid.types';
import { ConfirmDialogComponent } from '@shared/confirm-dialog/confirm-dialog';
import { NotificationService } from '@shared/notification';
import { ApprovalDocument, Decision, DocumentStatus } from '../../data/document.model';
import { DocumentsApi } from '../../data/documents.api';

const SCOPE = 'documents';

const STATUS_TONE: Record<DocumentStatus, string> = {
  Pending: 'badge-warning',
  Approved: 'badge-success',
  Rejected: 'badge-danger',
};

@Component({
  selector: 'app-document-approval',
  imports: [NzButtonModule, AppGridComponent, ConfirmDialogComponent, TslPipe],
  providers: [provideTranslationScope(SCOPE)],
  templateUrl: './document-approval.html',
  styleUrl: './document-approval.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocumentApprovalPage implements OnInit {
  private readonly api = inject(DocumentsApi);
  private readonly language = inject(LanguageService);
  private readonly notification = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly documents = signal<ApprovalDocument[]>([]);
  readonly loading = signal(false);
  readonly selectedIds = signal<readonly unknown[]>([]);
  readonly selectedCount = computed(() => this.selectedIds().length);

  readonly decision = signal<Decision | null>(null);
  readonly saving = signal(false);

  readonly isPending = (doc: ApprovalDocument): boolean => doc.status === 'Pending';

  readonly columns: AppGridColumn<ApprovalDocument>[] = [
    { field: 'title', title: 'รายการ', tslKey: 'Item' },
    { field: 'reason', title: 'เหตุผล', tslKey: 'Reason', value: (d) => d.reason ?? '-' },
    {
      field: 'status',
      title: 'สถานะเอกสาร',
      tslKey: 'Status',
      width: 180,
      type: 'badge',
      value: (d) => this.t(`Status.${d.status}`),
      cellClass: (d) => STATUS_TONE[d.status],
    },
  ];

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

  open(decision: Decision): void {
    if (this.selectedCount() > 0) {
      this.decision.set(decision);
    }
  }

  close(): void {
    if (!this.saving()) {
      this.decision.set(null);
    }
  }

  confirm(reason: string | undefined): void {
    const decision = this.decision();
    const ids = this.selectedIds() as number[];
    if (!decision || ids.length === 0 || !reason) {
      return;
    }

    this.saving.set(true);
    this.api
      .decide(decision, ids, reason)
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          const key = decision === 'approve' ? 'ApprovedDone' : 'RejectedDone';
          this.notification.success(this.t(key).replace('{count}', String(ids.length)), this.t('SuccessTitle'));
          this.finish();
        },
        error: (error: ApiError) => {
          if (error.status === 409 || error.status === 404) {
            this.notification.warning(this.t('Conflict'), this.t('WarningTitle'));
            this.finish();
          } else {
            this.notification.error(error.message, this.t('ErrorTitle'));
          }
        },
      });
  }

  private finish(): void {
    this.decision.set(null);
    this.selectedIds.set([]);
    this.load();
  }

  private t(key: string): string {
    return this.language.translate(key, SCOPE);
  }
}
