import { Module } from '@nestjs/common';
import { RetrievalServiceImpl } from './retrieval.service';

@Module({
  providers: [RetrievalServiceImpl],
  exports: [RetrievalServiceImpl],
})
export class RetrievalModule {}
