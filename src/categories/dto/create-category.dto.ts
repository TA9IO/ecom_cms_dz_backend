import { IsNotEmpty, IsString, IsUUID, Max, Min } from "class-validator";
import { Product } from "src/products/entities/product.entity";
import { Store } from "src/stores/entities/store.entity";
import { JoinTable, ManyToMany } from "typeorm";

export class CreateCategoryDto {
    @IsString()
    @IsNotEmpty()
    // @Min(3)
    // @Max(20)
    name: string;
    
    @IsString()
    @IsUUID("all")
    store: Store
}
