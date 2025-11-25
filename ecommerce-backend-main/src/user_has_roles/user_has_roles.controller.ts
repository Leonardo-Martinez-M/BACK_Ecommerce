import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserHasRolesService } from './user_has_roles.service';
import { CreateUserHasRoleDto } from './dto/create-user-has-role.dto';

@ApiTags('user_has_roles')
@Controller('user-has-roles')
export class UserHasRolesController {
  constructor(private readonly service: UserHasRolesService) {}

  @Post()
  async createUserHasRole(@Body() dto: CreateUserHasRoleDto) {
    return this.service.createUserHasRole(dto as any);
  }

  @Get()
  async getAllHasRoles() {
    return this.service.getAllHasRoles();
  }

  @Get(':id_user/:id_rol')
  async getHasRolesByUser(@Param('id_user') id_user: string, @Param('id_rol') id_rol: string) {
    return this.service.getHasRolesByUser(Number(id_user), id_rol);
  }

  @Delete(':id_user/:id_rol')
  async deleteUserHasRole(@Param('id_user') id_user: string, @Param('id_rol') id_rol: string) {
    return this.service.deleteUserHasRole(Number(id_user), id_rol);
  }
}
