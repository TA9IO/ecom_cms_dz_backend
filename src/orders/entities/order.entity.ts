// Import necessary modules from TypeORM
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from 'typeorm';
import { Product } from 'src/products/entities/product.entity';

// Define the OrderStatus enum to represent different states
enum OrderStatus {
    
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

  
  @ManyToOne(() => Product, (product) => product.orders)
  product: Product;

  // Add other necessary fields and methods as needed
}


