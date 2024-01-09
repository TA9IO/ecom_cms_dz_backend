// Import necessary modules from TypeORM
import { Product } from 'src/products/entities/product.entity';
import { Store } from 'src/stores/entities/store.entity';
import { BeforeUpdate, Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn, getRepository } from 'typeorm';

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
    
    // @BeforeUpdate()
    // async decreaseProductStockOnUpdate() {
    //   await this.updateProductStock();
    // }
  
    // private async updateProductStock() {
    //     const productRepository = getRepository(Product); // Import getRepository from TypeORM
    
    //     if (this.product && this.product.stock !== null && this.product.stock > 0) {
    //       this.product.stock -= 1;
    //       await productRepository.save(this.product); // Use the repository to save the changes
    //     } else {
    //       throw new Error('Product out of stock');
    //     }
    //   }
    
    @ManyToOne(() => Store, (store) => store.orders)
    store: Store;

    //dates
    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}


