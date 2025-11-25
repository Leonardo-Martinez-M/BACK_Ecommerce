import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
    @ApiProperty({ example: 'Juan', description: 'First name', required: false })
    name?: string;

    @ApiProperty({ example: 'Perez', description: 'Last name', required: false })
    lastname?: string;

    @ApiProperty({ example: '+34123456789', description: 'Phone number', required: false })
    phone?: string;

    @ApiProperty({ example: 'user.png', description: 'Avatar filename', required: false })
    image?: string;

    @ApiProperty({ example: 'token_string', description: 'Notification token', required: false })
    notification_token?: string;
}