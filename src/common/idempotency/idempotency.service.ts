import { Injectable } from '@nestjs/common';
import { IdempotencyRecord } from './idempotency.interface';

@Injectable()
export class IdempotencyService {
  async claim(record: IdempotencyRecord): Promise<IdempotencyRecord> {
    return record;
  }

  async get(key: string): Promise<IdempotencyRecord | null> {
    return { key, scope: 'stub', status: 'PENDING' };
  }
}
