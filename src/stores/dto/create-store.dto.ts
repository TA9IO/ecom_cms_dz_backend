import { IsString, IsBoolean, IsDate } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsString()
  location: string;

}
