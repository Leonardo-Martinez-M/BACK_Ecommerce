import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class CreateOrderHasProductDto {


  @ApiProperty()
  @IsNotEmpty({ message: 'El id del pedido no puede estar vacío.' })
  @IsNumber({}, { message: 'El id del pedido debe ser un número.' })
  id_order: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'El id del producto no puede estar vacío.' })
  @IsNumber({}, { message: 'El id del producto debe ser un número.' })
  id_product: number;

  @ApiProperty()
  @IsNotEmpty({ message: 'La cantidad no puede estar vacía.' })
  @IsNumber({}, { message: 'La cantidad debe ser un número.' })
  quantity: number;
}
