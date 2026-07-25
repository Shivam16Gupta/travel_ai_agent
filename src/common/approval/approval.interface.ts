export interface ApprovalRequest {
  actionType: string;
  actionRef: string;
}

export interface ApprovalResult {
  approved: boolean;
  approvalRef?: string;
}
