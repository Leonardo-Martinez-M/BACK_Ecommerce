import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateAddressDto {

    @ApiProperty({ example: 'Calle 123 #45', description: 'Dirección' })
    @IsNotEmpty({message: 'La dirección no puede estar vacía.'})
    @IsString({message: 'La dirección debe ser un texto.'})
    address: string;

    @ApiProperty({ example: 'Centro', description: 'Barrio' })
    @IsNotEmpty({message: 'El barrio no puede estar vacío.'})
    @IsString({message: 'El barrio debe ser un texto.'})
    neighborhood: string;

    @ApiProperty({ example: 1, description: 'ID del usuario' })
    @IsNotEmpty({message: 'El ID del usuario no puede estar vacío.'})
    @IsNumber({}, {message: 'El ID del usuario debe ser un número.'})
    id_user: number;

}   