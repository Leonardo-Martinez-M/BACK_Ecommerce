import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {

    @ApiProperty({ example: 'Ropa', description: 'Nombre de la categoria.' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
    @IsString({ message: 'El nombre debe ser un texto.' })
    name: string;
    
    @ApiProperty({ example: 'Categoría de ropa', description: 'Descripción de la categoría.' })
    @IsNotEmpty({ message: 'La descripción no puede estar vacía.' })
    @IsString({ message: 'La descripción debe ser un texto.' })
    description: string;

    @ApiProperty({ example: 'cat.png', description: 'Nombre del archivo de imagen', required: false })
    @IsString({ message: 'El nombre de la imagen debe ser un texto.' })
    @IsNotEmpty({ message: 'El nombre de la imagen no puede estar vacío.' })
    image: string;

}