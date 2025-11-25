import {
  Body,
  Controller,
  Post,
  UseGuards,
  Get,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiBody,
} from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { CreateRolDto } from './dto/create-rol.dto';
import { HasRoles } from '../auth/jwt/has-roles';
import { JwtRole } from '../auth/jwt/jwt-role';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { JwtRolesGuard } from '../auth/jwt/jwt-roles.guard';

@ApiTags('Roles')
@Controller('roles')
export class RolesController {
  constructor(private rolesService: RolesService) {}

  //Metdodo para obtener todos los roles
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener todos los roles.' })
  @ApiResponse({ status: 200, description: 'Lista de roles.' })
  @Get()
  async getAllRoles() {
    return this.rolesService.getAllRoles();
  }

  //Metdodo para obtener un rol por su ID
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtener un rol por id.' })
  @ApiResponse({ status: 200, description: 'Rol encontrado.' })
  @Get(':id')
  async getRoleById(@Param('id') id: string) {
    return this.rolesService.getRoleById(Number(id));
  }

  //Metdodo para crear un rol
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear un nuevo rol.' })
  @ApiResponse({ status: 201, description: 'Rol creado.' })
  @ApiBody({ type: CreateRolDto })
  @Post()
  async createRole(@Body() rol: CreateRolDto) {
    return this.rolesService.createRole(rol);
  }

  //Metdodo para actualizar un rol por su ID
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar un rol.' })
  @ApiResponse({ status: 200, description: 'Rol actualizado.' })
  @ApiBody({ type: CreateRolDto })
  @Put(':id')
  async updateRole(@Param('id') id: string, @Body() rol: CreateRolDto) {
    return this.rolesService.updateRole(Number(id), rol);
  }

  //Metdodo para eliminar un rol por su ID
  @HasRoles(JwtRole.SUPERADMIN, JwtRole.ADMIN)
  @UseGuards(JwtAuthGuard, JwtRolesGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar un rol.' })
  @ApiResponse({ status: 200, description: 'Rol eliminado.' })
  @Delete(':id')
  async deleteRole(@Param('id') id: string) {
    return this.rolesService.deleteRole(Number(id));
  }
}
