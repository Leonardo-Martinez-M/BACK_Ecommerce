import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateUserHasRoleDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'El id del usuario no puede estar vacío.' })
  @IsNumber({}, { message: 'El id del usuario debe ser un número.' })
  id_user: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El id del rol no puede estar vacío.' })
  @IsString({ message: 'El id del rol debe ser un texto.' })
  id_rol: string;

  @ApiProperty({ required: false })
  @IsNotEmpty({ message: 'La fecha de creación no puede estar vacía.' })
  @IsDate({ message: 'La fecha de creación debe ser una fecha válida.' })
  created_at?: Date;
}
