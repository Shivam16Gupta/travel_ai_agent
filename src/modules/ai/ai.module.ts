import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiOrchestratorService } from './orchestration/ai-orchestrator.service';

@Module({
  providers: [AiService, AiOrchestratorService],
  exports: [AiService, AiOrchestratorService],
})
export class AiModule {}
