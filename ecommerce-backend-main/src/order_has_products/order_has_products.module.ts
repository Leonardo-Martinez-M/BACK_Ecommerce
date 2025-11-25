import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderHasProducts } from 'src/order_has_products/order_has_products.entity';
import { OrderHasProductsService } from './order_has_products.service';
import { OrderHasProductsController } from './order_has_products.controller';

@Module({
  imports: [TypeOrmModule.forFeature([OrderHasProducts])],
  providers: [OrderHasProductsService],
  controllers: [OrderHasProductsController],
  exports: [OrderHasProductsService],
})
export class OrderHasProductsModule {}
