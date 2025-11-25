import { Cardholder } from "./card_holder";
import { ApiProperty } from '@nestjs/swagger';

export class CardTokenBody {
    @ApiProperty({ example: '4509953566233704' })
    card_number:      string;

    @ApiProperty({ example: '2026' })
    expiration_year:  string;

    @ApiProperty({ example: 12 })
    expiration_month: number;

    @ApiProperty({ example: '123' })
    security_code:    string;

    @ApiProperty({ type: () => Cardholder })
    cardholder:       Cardholder;
}

