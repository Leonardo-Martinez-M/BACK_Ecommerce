import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserHasRoles } from './user_has_roles.entity';

@Injectable()
export class UserHasRolesService {
  constructor(
    @InjectRepository(UserHasRoles)
    private repo: Repository<UserHasRoles>,
  ) {}

  async createUserHasRole(data: Partial<UserHasRoles>) {
    return this.repo.save(data);
  }

  async getAllHasRoles() {
    return this.repo.find();
  }

  async getHasRolesByUser(id_user: number, id_rol: string) {
    return this.repo.findOneBy({ id_user, id_rol });
  }

  async deleteUserHasRole(id_user: number, id_rol: string) {
    const existing = await this.getHasRolesByUser(id_user, id_rol);
    if (!existing) return null;
    await this.repo.delete({ id_user, id_rol });
    return existing;
  }
}
