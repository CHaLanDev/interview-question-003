import { AppGridColumn } from '@shared/components/app-grid/app-grid.types';
import { ApprovalDocument, DocumentStatus } from './document.model';

const STATUS_TONE: Record<DocumentStatus, string> = {
  Pending: 'badge-warning',
  Approved: 'badge-success',
  Rejected: 'badge-danger',
};

export function documentColumns(translate: (key: string) => string): AppGridColumn<ApprovalDocument>[] {
  return [
    { field: 'documentNumber', title: 'เลขที่เอกสาร', tslKey: 'DocumentNumber', width: 150 },
    { field: 'title', title: 'รายการ', tslKey: 'Item' },
    { field: 'createdAt', title: 'วันที่ขอ', tslKey: 'RequestedAt', width: 160, type: 'datetime' },
    { field: 'reason', title: 'เหตุผล', tslKey: 'Reason', value: (d) => d.reason ?? '-' },
    {
      field: 'status',
      title: 'สถานะเอกสาร',
      tslKey: 'Status',
      width: 150,
      type: 'badge',
      value: (d) => translate(`Status.${d.status}`),
      cellClass: (d) => STATUS_TONE[d.status],
    },
    { field: 'requestedBy', title: 'ผู้ขอ', tslKey: 'RequestedBy', width: 150 },
  ];
}
