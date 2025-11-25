import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { User } from 'src/users/user.entity';
import { Address } from '../address/address.entity';
import { OrderHasProducts } from '../order_has_products/order_has_products.entity';
import { Product } from '../products/product.entity';

@Entity('orders')
export class Order {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    id_client: number;
    
    @Column()
    id_address: number;

    @Column({default: 'PAGADO'})
    status: string;

    @CreateDateColumn()
    created_at: Date;
    
    @UpdateDateColumn()
    updated_at: Date;

    @ManyToOne(() => User, (user) => user.id)
    @JoinColumn({ name: 'id_client' })
    user: User;
    
    @ManyToOne(() => Address, (address) => address.id)
    @JoinColumn({ name: 'id_address' })
    address: Address;

    @OneToMany(() => OrderHasProducts, (ohp) => ohp.order)
    @JoinColumn({ referencedColumnName: 'id_order' })
    orderHasProducts: OrderHasProducts[]


}