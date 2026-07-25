import { Injectable } from '@nestjs/common';

@Injectable()
export class RetrievalServiceImpl {
  async retrieve(_query: string): Promise<unknown[]> {
    return [];
  }
}
