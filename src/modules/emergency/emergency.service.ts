import { Injectable } from '@nestjs/common';

@Injectable()
export class EmergencyService {
  async getByCountryCode(countryCode: string) {
    return { countryCode, contacts: [] };
  }
}
