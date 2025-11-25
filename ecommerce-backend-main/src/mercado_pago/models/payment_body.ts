import { Identification, Cardholder } from "./card_holder";
import { CreateOrderDto } from '../../orders/dto/create-order.dto';
import { ApiProperty } from '@nestjs/swagger';

export class Payer {
    @ApiProperty({ example: 'juan@example.com' })
    email:          string;

    @ApiProperty({ type: () => Identification })
    identification: Identification;
}

export class PaymentBody {
    @ApiProperty({ example: 100.5 })
    transaction_amount: number;

    @ApiProperty({ example: 'token_string' })
    token:              string;

    @ApiProperty({ example: 1 })
    installments:       number;

    @ApiProperty({ example: '123', description: 'Issuer id' })
    issuer_id:          string;

    @ApiProperty({ example: 'visa', description: 'Payment method id' })
    payment_method_id:  string;

    @ApiProperty({ type: () => Payer })
    payer:              Payer;

    @ApiProperty({ type: () => CreateOrderDto })
    order: CreateOrderDto
}