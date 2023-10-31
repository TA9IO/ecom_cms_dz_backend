import { Product } from 'src/products/entities/product.entity';
import { Store } from 'src/stores/entities/store.entity';
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, ManyToOne } from 'typeorm';

@Entity()
export class Category {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Store, (store) => store.category,
    {
      onDelete: "CASCADE",
      cascade: true,
      nullable: false
    })
  store: Store;

  @ManyToMany(() => Product, product => product.categories, { onDelete: 'CASCADE' }) // Define a Many-to-Many relationship with Category
  products: Product[];


}