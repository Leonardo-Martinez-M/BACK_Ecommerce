import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
    @ApiProperty({ example: 1, description: 'Id del cliente.' })
    @IsNotEmpty({ message: 'El id del cliente no puede estar vacío.' })
    @IsNumber({}, { message: 'El id del cliente debe ser un número.' })
    id_client: number;

    @ApiProperty({ example: 1, description: 'Id de la dirección.' })
    @IsNotEmpty({ message: 'El id de la dirección no puede estar vacío.' })
    @IsNumber({}, { message: 'El id de la dirección debe ser un número.' })
    id_address: number;

    // @ApiProperty({ example: 'PAGADO', description: 'Estado del pedido.', required: false })
    // @IsNotEmpty({ message: 'El estado del pedido no puede estar vacío.' })
    // @IsString({ message: 'El estado del pedido debe ser un texto.' })
    // status: string = "PAGADO";

    @ApiProperty({
        example: [{ id: 1, quantity: 2 }],
        description: 'Lista de productos con cantidad'
    })
    products: Array< { id: number; quantity: number; } >
}