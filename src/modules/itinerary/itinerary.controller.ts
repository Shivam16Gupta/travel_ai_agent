import { Controller, Get, Param } from '@nestjs/common';
import { ItineraryService } from './itinerary.service';

@Controller('itineraries')
export class ItineraryController {
  constructor(private readonly itineraryService: ItineraryService) {}

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.itineraryService.getById(id);
  }
}
