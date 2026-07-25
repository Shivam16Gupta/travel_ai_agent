import { Injectable } from '@nestjs/common';

@Injectable()
export class ItineraryService {
  async getById(id: string) {
    return { id, segments: [] };
  }
}
