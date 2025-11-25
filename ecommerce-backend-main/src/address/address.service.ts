import { Inject, Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from './address.entity';
import { Repository } from 'typeorm';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { JwtRole } from 'src/auth/jwt/jwt-role';

interface JwtUser {
  id: number;
  roles: JwtRole[];
}

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address) private addressRepository: Repository<Address>,
  ) {}

  // Método para crear una nueva dirección
  async createAddress(address: CreateAddressDto, user: JwtUser) {
    // Si el usuario es un cliente, nos aseguramos de que la dirección se cree para él mismo.
    // Esto evita que un cliente pueda crear direcciones para otros usuarios.
    if (user.roles.includes(JwtRole.CLIENT)) {
      address.id_user = user.id;
    }

    const newAddress = this.addressRepository.create(address);
    return this.addressRepository.save(newAddress);
  }

  // Método para obtener todas las direcciones
  async getAllAddress() {
    return this.addressRepository.find();
  }

  // Método para obtener direcciones por usuario
  getAddressByUser(id_user: number) {
    return this.addressRepository.findBy({ id_user: id_user });
  }

  async updateAddress(id: number, address: UpdateAddressDto, user: JwtUser) {
    const addressFound = await this.addressRepository.findOneBy({ id: id });
    if (!addressFound) {
      throw new HttpException('Direccion no encontrada', HttpStatus.NOT_FOUND);
    }

    // Verificación de propiedad: si es CLIENTE, solo puede editar si la dirección es suya.
    if (
      user.roles.includes(JwtRole.CLIENT) &&
      addressFound.id_user !== user.id
    ) {
      throw new HttpException(
        'No tienes permiso para editar esta dirección ya que no es tuya.',
        HttpStatus.FORBIDDEN,
      );
    }

    const updatedAddress = Object.assign(addressFound, address);
    return this.addressRepository.save(updatedAddress);
  }

  async deleteAddress(id: number, user: JwtUser) {
    const addressFound = await this.addressRepository.findOneBy({ id: id });
    if (!addressFound) {
      throw new HttpException('Direccion no encontrada.', HttpStatus.NOT_FOUND);
    }

    // Verificación de propiedad: si es CLIENTE, solo puede borrar si la dirección es suya.
    if (
      user.roles.includes(JwtRole.CLIENT) &&
      addressFound.id_user !== user.id
    ) {
      throw new HttpException(
        'No tienes permiso para eliminar esta dirección, ya que no es tuya.',
        HttpStatus.FORBIDDEN,
      );
    }

    return this.addressRepository.delete(id);
  }
}
