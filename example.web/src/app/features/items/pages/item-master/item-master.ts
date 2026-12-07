import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { finalize } from 'rxjs';

import { LanguageService } from '@core/i18n/language.service';
import { TslPipe, provideTranslationScope } from '@core/i18n/tsl.pipe';
import { ApiError } from '@core/models/api-error.model';
import { AppGridComponent } from '@shared/components/app-grid/app-grid.component';
import { AppGridAction, AppGridColumn } from '@shared/components/app-grid/app-grid.types';
import { NotificationService } from '@shared/notification';
import { Item, SaveItem } from '../../data/item.model';
import { ItemsApi } from '../../data/items.api';

const SCOPE = 'items';

const PAGE_SIZE = 10;

const EMPTY_ITEM: SaveItem = { code: '', name: '', unit: '', isActive: true };

@Component({
  selector: 'app-item-master',
  imports: [FormsModule, NzButtonModule, NzInputModule, NzModalModule, NzSwitchModule, AppGridComponent, TslPipe],
  providers: [provideTranslationScope(SCOPE)],
  templateUrl: './item-master.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemMasterPage implements OnInit {
  private readonly api = inject(ItemsApi);
  private readonly language = inject(LanguageService);
  private readonly notification = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = signal<Item[]>([]);
  readonly loading = signal(false);
  readonly pageSize = PAGE_SIZE;
  readonly pageIndex = signal(1);

  readonly dialogOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly form = signal<SaveItem>(EMPTY_ITEM);
  readonly saving = signal(false);
  readonly canSave = computed(() => {
    const { code, name, unit } = this.form();
    return !this.saving() && [code, name, unit].every((value) => value.trim() !== '');
  });

  readonly columns: AppGridColumn<Item>[] = [
    { field: 'code', title: 'รหัส', tslKey: 'Code', width: 140 },
    { field: 'name', title: 'รายการ', tslKey: 'Name' },
    { field: 'unit', title: 'หน่วยนับ', tslKey: 'Unit', width: 140 },
    {
      field: 'isActive',
      title: 'สถานะ',
      tslKey: 'Status',
      width: 140,
      type: 'badge',
      value: (i) => this.t(i.isActive ? 'Active' : 'Inactive'),
      cellClass: (i) => (i.isActive ? 'badge-success' : ''),
    },
  ];

  readonly actions = computed<AppGridAction<Item>[]>(() => [
    { id: 'edit', title: this.t('Edit'), iconClass: 'fa-solid fa-pen', action: (i) => this.openEdit(i) },
    {
      id: 'deactivate',
      title: this.t('Deactivate'),
      iconClass: 'fa-solid fa-ban',
      visible: (i) => i.isActive,
      action: (i) => this.save(i.id, { ...i, isActive: false }),
    },
    {
      id: 'activate',
      title: this.t('Activate'),
      iconClass: 'fa-solid fa-check',
      visible: (i) => !i.isActive,
      action: (i) => this.save(i.id, { ...i, isActive: true }),
    },
  ]);

  ngOnInit(): void {
    this.load();
  }

  load(showId?: number): void {
    this.loading.set(true);
    this.api
      .list()
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (items) => {
          this.items.set(items);
          const index = items.findIndex((i) => i.id === showId);
          if (index >= 0) {
            this.pageIndex.set(Math.floor(index / PAGE_SIZE) + 1);
          }
        },
        error: () => this.items.set([]),
      });
  }

  openAdd(): void {
    this.editingId.set(null);
    this.form.set(EMPTY_ITEM);
    this.dialogOpen.set(true);
  }

  openEdit(item: Item): void {
    this.editingId.set(item.id);
    this.form.set({ code: item.code, name: item.name, unit: item.unit, isActive: item.isActive });
    this.dialogOpen.set(true);
  }

  patch(changes: Partial<SaveItem>): void {
    this.form.update((form) => ({ ...form, ...changes }));
  }

  close(): void {
    if (!this.saving()) {
      this.dialogOpen.set(false);
    }
  }

  submit(): void {
    if (this.canSave()) {
      this.save(this.editingId(), this.form());
    }
  }

  private save(id: number | null, { code, name, unit, isActive }: SaveItem): void {
    if (this.saving()) {
      return;
    }

    this.saving.set(true);
    this.api
      .save(id, { code, name, unit, isActive })
      .pipe(
        finalize(() => this.saving.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (saved) => {
          this.notification.success(this.t('SavedDone').replace('{name}', () => saved.name), this.t('SuccessTitle'));
          this.dialogOpen.set(false);
          this.load(id === null ? saved.id : undefined);
        },
        error: (error: ApiError) => {
          const message = error.status === 409 ? this.t('DuplicateCode') : error.message;
          this.notification.error(message, this.t('ErrorTitle'));
        },
      });
  }

  private t(key: string): string {
    return this.language.translate(key, SCOPE);
  }
}
