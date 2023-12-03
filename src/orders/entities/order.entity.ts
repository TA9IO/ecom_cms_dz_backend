// Import necessary modules from TypeORM
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';
import { Store } from 'src/stores/entities/store.entity';

// Define the OrderStatus enum to represent different states
export enum OrderStatus {

    // FAILED_DELIVERY = 'failed_delivery',
    ORDER_PLACED = 'ORDER_PLACED',
    CONFIRMED = 'CONFIRMED',
    CANCELED = 'CANCELED',

    SHIPPED = 'SHIPPED',
    PENDING = 'PENDING',

    RETURNED = 'RETURNED',
    DELIVERED = 'DELIVERED',

    SUSPECTED_SPAM = 'SPAM',

}

// Define the Order entity
@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'enum',
        enum: OrderStatus,
        default: OrderStatus.PENDING,
    })
    status: OrderStatus;

    @Column()
    productPrice: number

    @Column()
    clientNumber: string;
    
    @Column()
    clientName: string;

    @Column()
    wilaya: string;

    @Column({nullable: true})
    note: string;

    @Column()
    shippingPrice: number

    @Column({ default: false })
    freeShiping: boolean

    @ManyToOne(() => Product, (product) => product.orders)
    product: Product;
    
    @ManyToOne(() => Store, (store) => store.orders)
    store: Store;

    //dates
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}


