import { Injectable } from '@nestjs/common';
import { ApprovalRequest, ApprovalResult } from './approval.interface';

@Injectable()
export class ApprovalService {
  async requestApproval(input: ApprovalRequest): Promise<ApprovalResult> {
    return { approved: false, approvalRef: `pending:${input.actionType}:${input.actionRef}` };
  }
}
