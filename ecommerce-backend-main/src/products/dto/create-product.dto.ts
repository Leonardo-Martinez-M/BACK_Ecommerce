import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsArray } from 'class-validator';

export class CreateProductDto {

    @ApiProperty({ example: 'Camiseta', description: 'Nombre del producto.' })
    @IsNotEmpty({ message: 'El nombre no puede estar vacío.' })
    @IsString({ message: 'El nombre debe ser un texto.' })
    name: string;

    @ApiProperty({ example: 'Camiseta de algodón', description: 'Descripción del producto.' })
    @IsNotEmpty({ message: 'La descripción no puede estar vacía.' })
    @IsString({ message: 'La descripción debe ser un texto.' })
    description: string;

    @ApiProperty({ example: 19.99, description: 'Precio del producto.' })
    @IsNotEmpty({ message: 'El precio no puede estar vacío.' })
    @IsNumber({}, { message: 'El precio debe ser un número.' })
    price: number;
    
    @ApiProperty({ 
        description: 'Un array con las URLs de las imágenes del producto.',
        example: ['https://example.com/image1.jpg', 'https://example.com/image2.png'],
        type: [String] 
    })
    @IsArray({ message: 'El listado de imágenes debe ser un array.' })
    @IsString({ each: true, message: 'Cada imagen debe ser una URL en formato texto.' })
    images: string[];

    @ApiProperty({ example: 1, description: 'ID de la categoría.' })
    @IsNotEmpty({ message: 'El ID de la categoría no puede estar vacío.' })
    @IsNumber({}, { message: 'El ID de la categoría debe ser un número.' })
    id_category: number;


}