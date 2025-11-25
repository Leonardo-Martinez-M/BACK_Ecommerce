import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderHasProducts } from '../order_has_products/order_has_products.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private ordersRepository: Repository<Order>,
    @InjectRepository(OrderHasProducts)
    private orderHasProductsRepository: Repository<OrderHasProducts>,
  ) {}

  //Metodo para obtener todas las ordenes
  async getAllOrders() {
    return this.ordersRepository.find({
      relations: ['user', 'address', 'orderHasProducts.product'],
    });
  }

  //Metodo para obtener todas las ordenes de un cliente
  async getOrdersByClient(idClient: number) {
    return this.ordersRepository.find({
      relations: ['user', 'address', 'orderHasProducts.product'],
      where: { id_client: idClient },
    });
  }

  //Metodo para obtener una orden por su ID
  async getOrderById(id: number) {
    const orderFound = await this.ordersRepository.findOne({
      relations: ['user', 'address', 'orderHasProducts.product'],
      where: { id },
    });
    if (!orderFound) {
      throw new HttpException('Orden no encontrada', HttpStatus.NOT_FOUND);
    }
    return orderFound;
  }

  //Metodo para crear una orden
  async createOrder(createOrderDto: CreateOrderDto) {
    const { id_client, id_address, products } = createOrderDto;

    // Crear la orden
    const newOrder = this.ordersRepository.create({
      id_client,
      id_address,
      status: 'PAGADO',
    });

    const savedOrder = await this.ordersRepository.save(newOrder);

    // Vincular productos con la orden
    if (products && products.length > 0) {
      const orderProducts = products.map((p) =>
        this.orderHasProductsRepository.create({
          id_order: savedOrder.id,
          id_product: p.id,
          quantity: p.quantity,
        }),
      );
      await this.orderHasProductsRepository.save(orderProducts);
    }

    // Regresa el pedido con sus productos relacionados
    return this.ordersRepository.findOne({
      where: { id: savedOrder.id },
      relations: ['user', 'address', 'orderHasProducts.product'],
    });
  }

  //Metodo para actualizar el estado de una orden
  async updateStatusOrder(id: number) {
    const orderFound = await this.ordersRepository.findOneBy({ id: id });
    if (!orderFound) {
      throw new HttpException('Orden no encontrada', HttpStatus.NOT_FOUND);
    }
    const updatedOrder = Object.assign(orderFound, { status: 'DESPACHADO' });
    return this.ordersRepository.save(updatedOrder);
  }

  //Metodo para eliminar una orden
  async deleteOrder(id: number) {
    const orderFound = await this.ordersRepository.findOneBy({ id });
    if (!orderFound) {
      throw new HttpException('Orden no encontrada', HttpStatus.NOT_FOUND);
    }
    return this.ordersRepository.delete(id);
  }
}
