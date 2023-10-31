import { IsNotEmpty, IsString, IsUUID } from "class-validator";
import { Product } from "src/products/entities/product.entity";
import { Store } from "src/stores/entities/store.entity";
import { JoinTable, ManyToMany } from "typeorm";

export class CreateCategoryDto {
    @IsString()
    @IsNotEmpty()
    name: string;
    
    @IsString()
    @IsUUID("all")
    store: Store
}
