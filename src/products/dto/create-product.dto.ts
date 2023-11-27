import { Type } from 'class-transformer';
import { IsString, IsNumber, IsNotEmpty, IsArray, IsOptional, IsPositive, IsUrl, IsDateString, IsBoolean, isUUID, IsUUID, Validate, isNotEmpty, ValidateNested } from 'class-validator';
import { UUID } from 'crypto';
import { Category } from 'src/categories/entities/category.entity';
import { Store } from 'src/stores/entities/store.entity';
import { IsArrayExist } from 'src/utils/validators/is-array-exists.validator';
import { IsExist } from 'src/utils/validators/is-exists.validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  //price
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  price: number;
  
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  @IsOptional()
  purchasePrice?: number //optional
  
  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
  @IsOptional()
  compareAtPrice?: number //optional
  // Storage details

  @IsBoolean()
  @IsNotEmpty()
  infiniteStorage: boolean;


  @IsNumber()
  @IsOptional()
  @IsPositive()
  @IsOptional()
  stock?: number; //optional

  // Storage details
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  SKU?: string; //optional

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  barcode?: string; //optional

  @IsNumber()
  @IsPositive()
  @IsOptional()
  weight?: number; //optional


  @IsString()
  @IsUrl()
  @IsOptional()
  imageUrl: string; //optional

  @IsBoolean()
  @IsOptional()
  isActive: boolean; //optional

  // @IsArray()
  // @IsUUID("all",{each:true})
  // @IsNotEmpty({ each: true }) // Each item in the array should not be empty
  // categories: Category[]; // Array of categories
  @IsArray()
  categories: Category[];
  
  @IsString()
  @IsUUID("all")
  store: Store

}
