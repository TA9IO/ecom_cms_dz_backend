import { Type } from 'class-transformer';
import { IsString, IsNumber, IsNotEmpty, IsArray, IsOptional, IsPositive, IsUrl, IsDateString, IsBoolean, isUUID, IsUUID, Validate } from 'class-validator';
import { UUID } from 'crypto';
import { Category } from 'src/categories/entities/category.entity';
import { Store } from 'src/stores/entities/store.entity';
import { IsArrayExist } from 'src/utils/validators/is-array-exists.validator';
import { IsExist } from 'src/utils/validators/is-exists.validator';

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

  @IsArray()
  @IsUUID("all",{each:true})
  @IsNotEmpty({ each: true }) // Each item in the array should not be empty
  categories: Category[]; // Array of categories
  
  @IsString()
  @IsUUID("all")
  store: Store

}
