import { Controller, Get, Param } from '@nestjs/common';
import { EmergencyService } from './emergency.service';

@Controller('emergency')
export class EmergencyController {
  constructor(private readonly emergencyService: EmergencyService) {}

  @Get(':countryCode')
  getByCountryCode(@Param('countryCode') countryCode: string) {
    return this.emergencyService.getByCountryCode(countryCode);
  }
}
