import { IsString, IsEmail, IsNotEmpty, MinLength } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class RegisterAuthDto {
    
    @ApiProperty({ example: 'Juan', description: 'Primer nombre.' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
    @IsString({ message: 'El nombre debe ser un texto.' })
    name: string;

    @ApiProperty({ example: 'Perez', description: 'Apellido.' })
    @IsNotEmpty({ message: 'El apellido no puede estar vacío.' })
    @IsString({ message: 'El apellido debe ser un texto.' })
    lastname: string;

    @ApiProperty({ example: 'juan@example.com', description: 'Correo electrónico.' })
    @IsNotEmpty({ message: 'El correo electrónico no puede estar vacío.' })
    @IsString({ message: 'El correo electrónico debe ser un texto.' })
    @IsEmail({}, { message: 'El email no es valido' })
    email: string;

    @ApiProperty({ example: '+34123456789', description: 'Número de teléfono.' })
    @IsNotEmpty({ message: 'El teléfono no puede estar vacío.' })
    @IsString({ message: 'El teléfono debe ser un texto.' })
    phone: string;

    @ApiProperty({ example: 'strongPassword123', description: 'Contraseña con mínimo 6 caracteres.' })
    @IsNotEmpty({ message: 'La contraseña no puede estar vacía.' })
    @IsString({ message: 'La contraseña debe ser un texto.' })
    @MinLength(6, { message: 'La contraseña debe tener mínimo 6 caracteres.' })
    password: string;

    @ApiProperty({ example: [1, 2], description: 'Array de IDs de roles.', required: false })
    rolesIds: number[];

}