import { DatePipe, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, input, model, output } from '@angular/core';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzTableModule, NzTableSortFn } from 'ng-zorro-antd/table';

import { TslPipe } from '@core/i18n/tsl.pipe';
import { AppGridAction, AppGridActionEvent, AppGridColumn } from './app-grid.types';

@Component({
  selector: 'app-grid',
  imports: [NzTableModule, NzDropdownModule, NzMenuModule, DatePipe, DecimalPipe, TslPipe],
  templateUrl: './app-grid.component.html',
  styleUrl: './app-grid.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppGridComponent<T extends object> {
  readonly data = input.required<readonly T[]>();
  readonly columns = input.required<readonly AppGridColumn<T>[]>();
  readonly actions = input<readonly AppGridAction<T>[]>();
  readonly actionsAfter = input(1);

  readonly loading = input(false);
  readonly pageable = input(true);
  readonly pageSize = input(20);
  readonly pageIndex = model(1);
  readonly sortable = input(true);
  readonly clickableRows = input(false);
  readonly emptyText = input('No records available.');

  readonly rowKey = input('id');
  readonly selectable = input(false);
  readonly rowSelectable = input<(row: T) => boolean>(() => true);
  readonly selectedKeys = model<readonly unknown[]>([]);

  readonly action = output<AppGridActionEvent<T>>();
  readonly rowClick = output<T>();

  protected readonly visibleColumns = computed(() => this.columns().filter((c) => !c.hidden));

  private readonly selectableKeys = computed(() =>
    this.data().filter((row) => this.rowSelectable()(row)).map((row) => this.keyOf(row)),
  );
  protected readonly hasSelectableRows = computed(() => this.selectableKeys().length > 0);
  protected readonly allChecked = computed(() => {
    const selected = new Set(this.selectedKeys());
    const keys = this.selectableKeys();
    return keys.length > 0 && keys.every((k) => selected.has(k));
  });
  protected readonly indeterminate = computed(() => !this.allChecked() && this.selectedKeys().length > 0);

  protected readonly sortFns = computed(() => {
    const fns = new Map<string, NzTableSortFn<T> | null>();
    for (const column of this.columns()) {
      const enabled = this.sortable() && (column.sortable ?? true);
      fns.set(column.field, enabled ? (a, b) => compare(this.getCellValue(a, column), this.getCellValue(b, column)) : null);
    }
    return fns;
  });

  constructor() {
    effect(() => {
      const allowed = new Set(this.selectableKeys());
      const current = this.selectedKeys();
      const kept = current.filter((k) => allowed.has(k));
      if (kept.length !== current.length) {
        this.selectedKeys.set(kept);
      }
    });
  }

  keyOf(row: T): unknown {
    return (row as Record<string, unknown>)[this.rowKey()];
  }

  canSelect(row: T): boolean {
    return this.rowSelectable()(row);
  }

  isSelected(row: T): boolean {
    return this.selectedKeys().includes(this.keyOf(row));
  }

  toggleRow(row: T, checked: boolean): void {
    if (!this.canSelect(row)) {
      return;
    }
    const key = this.keyOf(row);
    const others = this.selectedKeys().filter((k) => k !== key);
    this.selectedKeys.set(checked ? [...others, key] : others);
  }

  toggleAll(checked: boolean): void {
    this.selectedKeys.set(checked ? this.selectableKeys() : []);
  }

  onAction(item: AppGridAction<T>, row: T): void {
    item.action?.(row);
    this.action.emit({ action: item.id, dataItem: row });
  }

  hasVisibleActions(row: T): boolean {
    return (this.actions() ?? []).some((a) => this.isActionVisible(a, row));
  }

  isActionVisible(action: AppGridAction<T>, row: T): boolean {
    return action.visible ? action.visible(row) : true;
  }

  isActionDisabled(action: AppGridAction<T>, row: T): boolean {
    return action.disabled ? action.disabled(row) : false;
  }

  getCellValue(row: T, column: AppGridColumn<T>): unknown {
    return column.value ? column.value(row) : row[column.field];
  }

  getDateValue(row: T, column: AppGridColumn<T>): string | number | Date | null {
    return this.getCellValue(row, column) as string | number | Date | null;
  }

  getNumberValue(row: T, column: AppGridColumn<T>): number | string | null {
    return this.getCellValue(row, column) as number | string | null;
  }

  getCellClass(column: AppGridColumn<T>, row: T): string {
    return column.cellClass ? column.cellClass(row) : '';
  }

  dateFormat(column: AppGridColumn<T>): string {
    return column.format ?? (column.type === 'datetime' ? 'dd/MM/yyyy HH:mm' : 'dd/MM/yyyy');
  }

  numberFormat(column: AppGridColumn<T>): string {
    return column.format ?? '1.2-2';
  }
}

function compare(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a === null || a === undefined) return -1;
  if (b === null || b === undefined) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true });
}
