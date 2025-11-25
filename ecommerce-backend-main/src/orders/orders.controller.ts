import {
  Controller,
  UseGuards,
  Put,
  UseInterceptors,
  UploadedFile,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
  Param,
  Body,
  ParseIntPipe,
  Post,
  Get,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener todos las ordenes.' })
  @ApiResponse({ status: 200, description: 'Lista de ordenes.' })
  @Get()
  async getAllOrders() {
    return this.ordersService.getAllOrders();
  }

  @HasRoles(JwtRole.CLIENT, JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear una orden.' })
  @ApiResponse({ status: 201, description: 'Orden creada.' })
  @ApiBody({ type: CreateOrderDto })
  @Post()
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.createOrder(createOrderDto);
  }

  @HasRoles(JwtRole.CLIENT, JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener una orden por su ID.' })
  @ApiResponse({ status: 200, description: 'Orden encontrada.' })
  @Get(':id')
  async getOrderById(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.getOrderById(id);
  }

  @HasRoles(JwtRole.CLIENT, JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get orders for a client' })
  @ApiResponse({ status: 200, description: 'Orders for the client' })
  @Get('client/:id_client')
  async getOrdersByClient(@Param('id_client', ParseIntPipe) idClient: number) {
    return this.ordersService.getOrdersByClient(idClient);
  }

  @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update order status' })
  @ApiResponse({ status: 200, description: 'Order status updated' })
  @Put(':id')
  async updateStatus(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.updateStatusOrder(id);
  }

  @HasRoles(JwtRole.ADMIN, JwtRole.SUPERADMIN,)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete an order' })
  @ApiResponse({ status: 200, description: 'Order deleted' })
  @Delete(':id')
  async deleteOrder(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.deleteOrder(id);
  }
}
