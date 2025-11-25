import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateOrderHasProductDto {
  
  @ApiProperty({ required: false })
  @IsNotEmpty({ message: 'La cantidad no puede estar vacía.' })
  @IsNumber({}, { message: 'La cantidad debe ser un número.' })
  quantity?: number;
}
