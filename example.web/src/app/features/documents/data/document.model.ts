export type DocumentStatus = 'Pending' | 'Approved' | 'Rejected';

export type Decision = 'approve' | 'reject';

export interface ApprovalDocument {
  id: number;
  documentNumber: string;
  title: string;
  reason: string | null;
  status: DocumentStatus;
  createdAt: string;
  decidedAt: string | null;
  requestedBy: string;
}
