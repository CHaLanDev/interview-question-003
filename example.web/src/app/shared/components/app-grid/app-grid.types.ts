export type AppGridColumnType =
  | 'text'
  | 'number'
  | 'date'
  | 'datetime'
  | 'badge'
  | 'boolean';

export interface AppGridColumn<T> {
  field: keyof T & string;
  title: string;
  tslKey?: string;
  width?: number;
  type?: AppGridColumnType;
  sortable?: boolean;
  filterable?: boolean;
  hidden?: boolean;
  format?: string;
  cellClass?: (row: T) => string;
  value?: (row: T) => unknown;
}

export type AppGridActionThemeColor =
  | 'base'
  | 'primary'
  | 'secondary'
  | 'info'
  | 'success'
  | 'warning'
  | 'error';

export interface AppGridAction<T> {
  id: string;
  title: string;
  iconClass?: string;
  themeColor?: AppGridActionThemeColor;
  visible?: (row: T) => boolean;
  disabled?: (row: T) => boolean;
  action?: (row: T) => void;
}

export interface AppGridActionEvent<T> {
  action: string;
  dataItem: T;
}
