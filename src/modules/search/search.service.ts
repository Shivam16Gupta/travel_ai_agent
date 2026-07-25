import { Injectable } from '@nestjs/common';
import { SearchFlightsDto } from './dto/search-flights.dto';
import { SearchHotelsDto } from './dto/search-hotels.dto';

@Injectable()
export class SearchService {
  async searchFlights(_dto: SearchFlightsDto) {
    return [];
  }

  async searchHotels(_dto: SearchHotelsDto) {
    return [];
  }
}
