import { IsString, IsEmail, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginAuthDto {

    @ApiProperty({ example: 'adminDos@gmail.com', description: 'Correo electrónico.' })
    @IsNotEmpty({ message: 'El correo electrónico no puede estar vacío.' })
    @IsString({ message: 'El correo electrónico debe ser un texto.' })
    @IsEmail({}, { message: 'El correo electrónico debe tener un formato válido.' })
    email: string;

    @ApiProperty({ example: 'Admin1234!', description: 'Contraseña.' })
    @IsNotEmpty({ message: 'La contraseña no puede estar vacía.' })
    @IsString({ message: 'La contraseña debe ser un texto.' })
    password: string;

}