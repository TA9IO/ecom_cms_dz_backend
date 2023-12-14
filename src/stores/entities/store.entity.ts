import { Brand } from 'src/brands/entities/brand.entity';
import { Category } from 'src/categories/entities/category.entity';
import { Order } from 'src/orders/entities/order.entity';
import { Product } from 'src/products/entities/product.entity';
import { User } from 'src/users/entities/user.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany, // Import this for the user relationship
} from 'typeorm';

@Entity()
export class Store {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column()
    name: string;
    //  store-related properties 
    @Column()
    description: string;
    
    @Column()
    logo: string;

    @Column({nullable: true})
    location: string;

    @Column({ default: true })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date; 

    @UpdateDateColumn()
    updatedAt: Date;

    // Define a Many-to-One relationship with User 
    @ManyToOne(() => User, (user) => user.stores, {onDelete: "CASCADE"})
    user: User;
    
    @OneToMany(() => Product, (product) => product.store)
    products: Product[]; // Define the One-to-Many relationship
    
    @OneToMany(() => Category, (category) => category.store)
    category: Category[]; // Define the One-to-Many relationship
    
    @OneToMany(() => Order, (orders) => orders.store)
    orders: Order[]; // Define the One-to-Many relationship
    
    @OneToMany(() => Brand, (brand) => brand.store)
    brands: Brand[]; // Define the One-to-Many relationship
}
