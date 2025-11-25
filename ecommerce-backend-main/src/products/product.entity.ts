import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  JoinTable,
  ManyToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from '../categories/category.entity';
import { ProductImage } from './product-image.entity';
import { OrderHasProducts } from '../order_has_products/order_has_products.entity';

@Entity({ name: 'products' })
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  price: number;

  @Column()
  id_category: number;
  
  @OneToMany(() => ProductImage, (productImage) => productImage.product)
  images: ProductImage[];
  
  @ManyToOne(() => Category, (category) => category.id)
  @JoinColumn({ name: 'id_category' })
  category: Category;
  
  @OneToMany(() => OrderHasProducts, (ohp) => ohp.product)
  @JoinColumn({ referencedColumnName: 'id_product' })
  orderHasProducts: OrderHasProducts[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
