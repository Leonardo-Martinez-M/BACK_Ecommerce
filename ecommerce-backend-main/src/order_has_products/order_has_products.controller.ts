import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseInterceptors,
  UseGuards
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrderHasProductsService } from './order_has_products.service';
import { CreateOrderHasProductDto } from './dto/create-order-has-product.dto';
import { UpdateOrderHasProductDto } from './dto/update-order-has-product.dto';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiConsumes,
} from '@nestjs/swagger';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiTags('order_has_products')
@Controller('order-has-products')
export class OrderHasProductsController {
  constructor(private readonly service: OrderHasProductsService) {}

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear una relacion entre orden y producto' })
  @ApiResponse({ status: 201, description: 'Relacion creada.' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('file'))
  //Metodo para crear una relacion entre orden y producto
  @Post()
  async createOrderHasProduct(@Body() dto: CreateOrderHasProductDto) {
    return this.service.createOrderHasProduct(dto as any);
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.CLIENT, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener todas las relaciones entre ordenes y productos' })
  @ApiResponse({ status: 200, description: 'Lista de relaciones.' })
  //Metdodo para obtener todas las relaciones entre ordenes y productos
  @Get()
  async getAllOrderHasProducts() {
    return this.service.getAllOrderHasProducts();
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.CLIENT, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener una relacion entre orden y producto por sus IDs' })
  @ApiResponse({ status: 200, description: 'Relacion obtenida.' })
  //Metodo para obtener una relacion entre orden y producto por sus IDs
  @Get(':id_order/:id_product')
  async getOneOrderHasProduct(
    @Param('id_order') id_order: string,
    @Param('id_product') id_product: string,
  ) {
    return this.service.getOneOrderHasProduct(
      Number(id_order),
      Number(id_product),
    );
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar una relacion entre orden y producto' })
  @ApiResponse({ status: 200, description: 'Relacion actualizada.' })
  //Metodo para actualizar una relacion entre orden y producto por sus IDs
  @Put(':id_order/:id_product')
  async updateOrderHasProduct(
    @Param('id_order') id_order: string,
    @Param('id_product') id_product: string,
    @Body() dto: UpdateOrderHasProductDto,
  ) {
    return this.service.update(
      Number(id_order),
      Number(id_product),
      dto as any,
    );
  }

  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar una relacion entre orden y producto' })
  @ApiResponse({ status: 200, description: 'Relacion eliminada.' })
  //Metodo para eliminar una relacion entre orden y producto por sus IDs
  @Delete(':id_order/:id_product')
  async deleteOrderHasProduct(
    @Param('id_order') id_order: string,
    @Param('id_product') id_product: string,
  ) {
    return this.service.deleteOrderHasProduct(
      Number(id_order),
      Number(id_product),
    );
  }
}
