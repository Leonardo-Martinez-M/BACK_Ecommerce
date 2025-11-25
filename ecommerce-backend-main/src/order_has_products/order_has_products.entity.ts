import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Order } from 'src/orders/order.entity';
import { Product } from '../products/product.entity';
@Entity('order_has_products')
export class OrderHasProducts {

    @PrimaryColumn()
    id_order: number;
    
    @PrimaryColumn()
    id_product: number;

    @Column()
    quantity: number;

    @CreateDateColumn()
    created_at: Date;
    
    @UpdateDateColumn()
    updated_at: Date;

    @ManyToOne(() => Order, (order) => order.id)
    @JoinColumn({ name: 'id_order' })
    order: Order
    
    @ManyToOne(() => Product, (product) => product.id)
    @JoinColumn({ name: 'id_product' })
    product: Product

}