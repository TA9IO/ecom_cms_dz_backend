import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsBoolean, ValidateNested, IsNumberString, Length, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';
import { Product } from 'src/products/entities/product.entity';
import { Store } from 'src/stores/entities/store.entity';

enum OrderStatus {
    ORDER_PLACED = 'ORDER_PLACED',
    CONFIRMED = 'CONFIRMED',
    CANCELED = 'CANCELED',

    SHIPPED = 'SHIPPED',
    PENDING = 'PENDING',

    RETURNED = 'RETURNED',
    DELIVERED = 'DELIVERED',

    SUSPECTED_SPAM = 'SPAM',
}

export class CreateOrderDto {

    @IsEnum(OrderStatus)
    status: OrderStatus;

    @IsNumber()
    productPrice: number;

    @IsNotEmpty()
    @IsString({ message: 'Client number must be a string or number.' })
    @IsNumberString({ no_symbols: true }, { message: 'Client number must be a valid number.' })
    @Length(9, 11, { message: 'Client number must be at least 9 characters long.' })
    clientNumber: string;

    @IsString()
    clientName: string;

    @IsString()
    wilaya: string;

    @IsOptional()
    @IsString()
    note: string;

    @IsNumber()
    shippingPrice: number;

    @IsBoolean()
    freeShipping: boolean;

    @IsString()
    @IsUUID("all")
    product: Product

    @IsString()
    @IsUUID("all")
    store: Store


}

