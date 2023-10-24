import { IsNotEmpty, IsString } from "class-validator";
import { Product } from "src/products/entities/product.entity";
import { JoinTable, ManyToMany } from "typeorm";

export class CreateCategoryDto {
    @IsString()
    @IsNotEmpty()
    name: string;
    
    
}
