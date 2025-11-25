import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class UpdateAddressDto {

    @IsNotEmpty({ message: 'La dirección no puede estar vacía.' })
    @IsString({ message: 'La dirección debe ser un texto.' })
    @ApiProperty({ example: 'Calle 123 #45', description: 'Address', required: false })
    address?: string;

    @IsNotEmpty({ message: 'El barrio no puede estar vacío.' })
    @IsString({ message: 'El barrio debe ser un texto.' })
    @ApiProperty({ example: 'Centro', description: 'Neighborhood', required: false })
    neighborhood?: string;

    @IsNotEmpty({ message: 'El ID del usuario no puede estar vacío.' })
    @IsNumber({}, { message: 'El ID del usuario debe ser un número.' })
    @ApiProperty({ example: 1, description: 'User id', required: false })
    id_user?: number
 }