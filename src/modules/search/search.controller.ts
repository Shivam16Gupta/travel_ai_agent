import { Body, Controller, Post } from '@nestjs/common';
import { SearchFlightsDto } from './dto/search-flights.dto';
import { SearchHotelsDto } from './dto/search-hotels.dto';
import { SearchService } from './search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Post('flights')
  searchFlights(@Body() dto: SearchFlightsDto) {
    return this.searchService.searchFlights(dto);
  }

  @Post('hotels')
  searchHotels(@Body() dto: SearchHotelsDto) {
    return this.searchService.searchHotels(dto);
  }
}
