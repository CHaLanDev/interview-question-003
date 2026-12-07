export type DocumentStatus = 'Pending' | 'Approved' | 'Rejected';

export type Decision = 'approve' | 'reject';

export interface ApprovalDocument {
  id: number;
  title: string;
  reason: string | null;
  status: DocumentStatus;
  decidedAt: string | null;
}
