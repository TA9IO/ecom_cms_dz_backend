import { IsNotEmpty, IsOptional, IsString, IsUUID, IsUrl, Max, Min } from "class-validator";
import { Store } from "src/stores/entities/store.entity";

export class CreateBrandDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsUUID("all")
    store: Store

    @IsString()
    @IsUrl()
    @IsOptional()
    imageUrl: string; //optional

}
