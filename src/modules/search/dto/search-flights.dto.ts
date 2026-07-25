import { IsDateString, IsOptional, IsString } from 'class-validator';

export class SearchFlightsDto {
  @IsString()
  origin!: string;

  @IsString()
  destination!: string;

  @IsDateString()
  departureDate!: string;

  @IsOptional()
  @IsDateString()
  returnDate?: string;
}
