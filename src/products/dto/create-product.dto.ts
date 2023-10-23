import { IsString, IsNumber, IsNotEmpty, IsArray, IsOptional, IsPositive, IsUrl, IsDateString, IsBoolean } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  price: number;

  @IsString()
  @IsNotEmpty()
  description: string;

//   @IsArray()
//   @IsString({ each: true })
//   @IsNotEmpty({ each: true })
//   tags: string[];

  @IsNumber()
  @IsOptional()
  @IsPositive()
  stock: number;

  @IsString()
  @IsOptional()
  @IsUrl()
  imageUrl: string;

  @IsBoolean()
  @IsOptional()
  isActive: boolean;
}
