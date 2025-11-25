import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateRolDto {

    @ApiProperty({ example: 'ADMIN', description: 'Role id' })
    @IsNotEmpty({message: 'El id no puede estar vacío.'})
    @IsNumber({}, {message: 'El id debe ser un número.'})
    id: number;

    @ApiProperty({ example: 'Administrator', description: 'Role name' })
    @IsNotEmpty({message: 'El nombre no puede estar vacío.'})
    @IsString({message: 'El nombre debe ser un texto.'})
    name: string;
    
    @ApiProperty({ example: 'admin.png', description: 'Icon filename' })
    @IsNotEmpty({message: 'La imagen no puede estar vacía.'})
    @IsString({message: 'La imagen debe ser un texto.'})
    image: string;
    
    @ApiProperty({ example: '/admin', description: 'Route associated to role' })
    @IsNotEmpty({message: 'La ruta no puede estar vacía.'})
    @IsString({message: 'La ruta debe ser un texto.'})
    route: string;

}