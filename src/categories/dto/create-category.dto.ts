import { IsNotEmpty, IsString, IsUUID } from "class-validator";
import { Store } from "src/stores/entities/store.entity";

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
