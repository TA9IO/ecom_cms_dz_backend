import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    BaseEntity,
    ManyToMany,
    JoinTable,
    CreateDateColumn,
    UpdateDateColumn,
  } from 'typeorm';
//   import { Category } from './category.entity'; // Import the Category entity
  
  @Entity('products')
  export class Product extends BaseEntity {
    @PrimaryGeneratedColumn("uuid")
    id: string;
  
    @Column()
    name: string;
  
    @Column({ type: 'float' })
    price: number;
  
    @Column()
    description: string;
  
    // @Column('simple-array', { default: [] })
    // tags: string[];
  
    @Column({ type: 'int', default: Infinity })
    stock: number;
  
    @Column({ type: 'text', nullable: true })
    imageUrl: string | null;
  
    @CreateDateColumn()
    createdAt: Date;
  
    @UpdateDateColumn()
    updatedAt: Date;
  
    @Column({ type: 'boolean', default: true })
    isActive: boolean;
  
    // Define a many-to-many relationship with categories
    // @ManyToMany(() => Category)
    // @JoinTable()
    // categories: Category[];
  }
  