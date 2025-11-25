import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AssignRoleDto } from './dto/assign-role.dto';
import { Rol } from '../roles/rol.entity';
import storage = require('../utils/cloud_storage');

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User) private usersRepository: Repository<User>,
        @InjectRepository(Rol) private rolesRepository: Repository<Rol>,
    ) { }

    create(user: CreateUserDto) {
        const newUser = this.usersRepository.create(user);
        return this.usersRepository.save(newUser);
    }


    findAll() {
        return this.usersRepository.find({ relations: ['roles'] });
    }

    async findById(id: number) {
        const userFound = await this.usersRepository.findOne({
            where: { id },
            relations: ['roles']
        });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        return userFound;
    }

    async update(id: number, user: UpdateUserDto) {
        const userFound = await this.usersRepository.findOneBy({ id: id });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        console.log('User:', user);


        const updatedUser = Object.assign(userFound, user);
        return this.usersRepository.save(updatedUser);
    }


    async updateWithImage(file: Express.Multer.File, id: number, user: UpdateUserDto) {
        const url = await storage(file, file.originalname);
        console.log('URL: ' + url);
        console.log('UserURL: ', user);

        if (url === undefined && url === null) {
            throw new HttpException('La imagen no se pudo guardar', HttpStatus.INTERNAL_SERVER_ERROR);
        }

        const userFound = await this.usersRepository.findOneBy({ id: id });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }
        user.image = url;
        const updatedUser = Object.assign(userFound, user);
        return this.usersRepository.save(updatedUser);
    }

    async delete(id: number) {
        const userFound = await this.usersRepository.findOneBy({ id });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        return this.usersRepository.remove(userFound);
    }

    async assignRole(assignRoleDto: AssignRoleDto) {
        const { id_user, id_rol } = assignRoleDto;

        const userFound = await this.usersRepository.findOne({
            where: { id: id_user },
            relations: ['roles']
        });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        const rolFound = await this.rolesRepository.findOneBy({ id: id_rol });

        if (!rolFound) {
            throw new HttpException('Rol no existe', HttpStatus.NOT_FOUND);
        }

        // Check if role already assigned
        const alreadyAssigned = userFound.roles.some(r => r.id === id_rol);
        if (alreadyAssigned) {
            throw new HttpException('El rol ya está asignado a este usuario', HttpStatus.CONFLICT);
        }

        userFound.roles.push(rolFound);
        return this.usersRepository.save(userFound);
    }

    async removeRole(id_user: number, id_rol: number) {
        const userFound = await this.usersRepository.findOne({
            where: { id: id_user },
            relations: ['roles']
        });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        const roleIndex = userFound.roles.findIndex(r => r.id === id_rol);
        if (roleIndex === -1) {
            throw new HttpException('El rol no está asignado a este usuario', HttpStatus.NOT_FOUND);
        }

        userFound.roles.splice(roleIndex, 1);
        return this.usersRepository.save(userFound);
    }

    async getUserRoles(id_user: number) {
        const userFound = await this.usersRepository.findOne({
            where: { id: id_user },
            relations: ['roles']
        });

        if (!userFound) {
            throw new HttpException('Usuario no existe', HttpStatus.NOT_FOUND);
        }

        return userFound.roles;
    }

}
