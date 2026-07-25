import { IsDateString, IsString } from 'class-validator';

export class SearchHotelsDto {
  @IsString()
  destination!: string;

  @IsDateString()
  checkIn!: string;

  @IsDateString()
  checkOut!: string;
}
