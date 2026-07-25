import { Injectable } from '@nestjs/common';

@Injectable()
export class AiOrchestratorService {
  async plan() {
    return { message: 'AI orchestration scaffold only' };
  }
}
