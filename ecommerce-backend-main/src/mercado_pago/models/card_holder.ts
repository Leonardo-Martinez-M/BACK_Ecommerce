import { ApiProperty } from '@nestjs/swagger';

export class Identification {
    @ApiProperty({ example: '12345678' })
    number: string;

    @ApiProperty({ example: 'CI' })
    type:   string;
}

export class Cardholder {
    @ApiProperty({ type: () => Identification })
    identification: Identification;

    @ApiProperty({ example: 'Juan Perez' })
    name: string;
}
