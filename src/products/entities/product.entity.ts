import { Category } from 'src/categories/entities/category.entity';
import { Brand } from 'src/brands/entities/brand.entity';
import { Order } from 'src/orders/entities/order.entity';
import { Store } from 'src/stores/entities/store.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  BaseEntity,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column()
  description: string;

  //price
  @Column({ type: 'float' })
  price: number;

  @Column({ nullable: true }) // Adjust the type based on your requirements
  purchasePrice: number;

  @Column({ nullable: true }) // Adjust the type based on your requirements
  compareAtPrice: number;

  // Storage details
  @Column('boolean', { default: true }) // Adjust the type based on your requirements
  infiniteStorage: boolean;

  @Column({ type: 'int', nullable: true })
  stock: number;

  // Storage details
  @Column({ nullable: true })
  SKU: string;

  @Column({ nullable: true })
  barcode: string;

  @Column({ type: 'float', nullable: true }) // Adjust the type based on your requirements
  weight: number;

  //images
  @Column({ type: 'text', nullable: true })
  imageUrl: string | null;


  //dates
  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  //active
  @Column({ type: 'boolean', default: true })
  isActive: boolean;
 
  @BeforeInsert()
  @BeforeUpdate()
  updateStorageBasedOnInfiniteStorage() {
    if (this.infiniteStorage) {
      this.stock = null;
    } else if (this.stock === null) {
      // handle the case when infiniteStorage is false and stock is null
      this.infiniteStorage = true;
    }
  }

  @ManyToMany(() => Category, category => category.products,) // Define a Many-to-Many relationship with Category
  @JoinTable({
    name: "products_categories", // table name for the junction table of this relation
    joinColumn: {
      name: "product",
      referencedColumnName: "id"
    },
    inverseJoinColumn: {
      name: "category",
      referencedColumnName: "id"
    }
  }) // Create the join table in the database
  categories: Category[]; // This will hold the related categories

  // Define a Many-to-One relationship with User
  @ManyToOne(() => Store, (store) => store.products,
    {
      onDelete: "CASCADE",
      cascade: true,
      nullable: false
    })
  store: Store;

  @OneToMany(() => Order, (order) => order.product)
  orders: Order[];

  @ManyToOne(() => Brand, (brand) => brand.products)
  brand: Brand[];
}
