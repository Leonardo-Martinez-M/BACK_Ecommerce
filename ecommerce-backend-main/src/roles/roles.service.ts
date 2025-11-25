import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Rol } from './rol.entity';
import { Repository } from 'typeorm';
import { CreateRolDto } from './dto/create-rol.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Rol) private rolesRepository: Repository<Rol>,
  ) {}

  //Metdodo para crear un rol.
  async createRole(rol: CreateRolDto) {
    const newRol = this.rolesRepository.create(rol);
    return this.rolesRepository.save(newRol);
  }

  //Metdodo para obtener todos los roles.
  async getAllRoles() {
    return this.rolesRepository.find();
  }

  //Metdodo para obtener un rol por su ID.
  async getRoleById(id: number) {
    const rolFound = await this.rolesRepository.findOneBy({ id });
    if (!rolFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }
    return rolFound;
  }

  //Metdodo para actualizar un rol por su ID.
  async updateRole(id: number, rol: CreateRolDto) {
    const rolFound = await this.rolesRepository.findOneBy({ id });
    if (!rolFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }
    const updatedRol = Object.assign(rolFound, rol);
    return this.rolesRepository.save(updatedRol);
  }

  //Metdodo para eliminar un rol por su ID.
  async deleteRole(id: number) {
    const rolFound = await this.rolesRepository.findOneBy({ id });
    if (!rolFound) {
      throw new HttpException('Rol no encontrado', HttpStatus.NOT_FOUND);
    }
    return this.rolesRepository.delete(id);
  }
}
