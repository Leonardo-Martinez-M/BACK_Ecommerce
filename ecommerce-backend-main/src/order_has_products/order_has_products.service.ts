import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderHasProducts } from 'src/order_has_products/order_has_products.entity';

@Injectable()
export class OrderHasProductsService {
  constructor(
    @InjectRepository(OrderHasProducts)
    private repo: Repository<OrderHasProducts>,
  ) {}

  //Metodo para crear una relacion entre orden y producto
  async createOrderHasProduct(data: Partial<OrderHasProducts>) {
    return this.repo.save(data);
  }

  //Metdodo para obtener todas las relaciones entre ordenes y productos
  async getAllOrderHasProducts() {
    return this.repo.find({ relations: ['order', 'product'] });
  }

  //Metodo para obtener una relacion entre orden y producto por sus IDs
  async getOneOrderHasProduct(id_order: number, id_product: number) {
    return this.repo.findOne({
      where: { id_order, id_product },
      relations: ['order', 'product'],
    });
  }

  //Metodo para actualizar una relacion entre orden y producto
  async update(
    id_order: number,
    id_product: number,
    changes: Partial<OrderHasProducts>,
  ) {
    await this.repo.update({ id_order, id_product }, changes);
    return this.getOneOrderHasProduct(id_order, id_product);
  }

  //Metodo para eliminar una relacion entre orden y producto
  async deleteOrderHasProduct(id_order: number, id_product: number) {
    const found = await this.getOneOrderHasProduct(id_order, id_product);
    if (!found) return null;
    await this.repo.delete({ id_order, id_product });
    return found;
  }
}
