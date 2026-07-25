export interface IdempotencyRecord {
  key: string;
  scope: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  responseRef?: string;
}
