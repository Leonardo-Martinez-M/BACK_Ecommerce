import {
  Controller,
  UseGuards,
  Put,
  Param,
  Body,
  ParseIntPipe,
  Post,
  Get,
  Delete,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@ApiTags('Address')
@Controller('address')
export class AddressController {
  constructor(private addressService: AddressService) {}

  // Un CLIENTE puede crear una dirección para sí mismo. Un ADMIN puede crearla para cualquier usuario.
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear una nueva dirección' })
  @ApiResponse({ status: 201, description: 'Dirección creada' })
  @Post()
  async createAddress(@Body() address: CreateAddressDto, @Req() req: any) {
    // Pasamos el usuario autenticado (req.user) al servicio
    return this.addressService.createAddress(address, req.user);
  }

  // Solo los ADMINS pueden ver TODAS las direcciones.
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener todas las direcciones' })
  @ApiResponse({ status: 200, description: 'Lista de direcciones' })
  @Get()
  async getAllAddress() {
    return this.addressService.getAllAddress();
  }

  // Un CLIENTE solo puede ver sus propias direcciones.
  // Un ADMIN puede ver las direcciones de cualquier usuario.
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener direcciones para un usuario' })
  @ApiResponse({ status: 200, description: 'Direcciones para el usuario' })
  @Get('user/:id_user')
  async getAddressByUser(
    @Param('id_user', ParseIntPipe) id_user: number,
    @Req() req: any,
  ) {
    // Si el rol es CLIENTE, solo puede consultar sus propias direcciones.
    // Forzamos que el id_user sea el del token.
    if (req.user.roles.includes(JwtRole.CLIENT)) {
      return this.addressService.getAddressByUser(req.user.id);
    }
    // Si es ADMIN, puede consultar por cualquier id_user.
    return this.addressService.getAddressByUser(id_user);
  }

  // Un CLIENTE solo puede actualizar sus propias direcciones.
  // Un ADMIN puede actualizar cualquiera.
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar una dirección' })
  @ApiResponse({ status: 200, description: 'Dirección actualizada' })
  @Put(':id')
  async updateAddress(
    @Param('id', ParseIntPipe) id: number,
    @Body() address: UpdateAddressDto,
    @Req() req: any,
  ) {
    return this.addressService.updateAddress(id, address, req.user);
  }

  // Un CLIENTE solo puede borrar sus propias direcciones.
  // Un ADMIN puede borrar cualquiera.
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN, JwtRole.CLIENT)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar una dirección' })
  @ApiResponse({ status: 200, description: 'Dirección eliminada' })
  @Delete(':id')
  async deleteAddress(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.addressService.deleteAddress(id, req.user);
  }
}
