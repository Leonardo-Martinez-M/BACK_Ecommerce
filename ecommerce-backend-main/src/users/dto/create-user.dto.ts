import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {

    @ApiProperty({ example: 'Juan', description: 'First name of the user' })
    name: string;

    @ApiProperty({ example: 'Perez', description: 'Last name of the user' })
    lastname: string;

    @ApiProperty({ example: 'juan@example.com', description: 'Email address' })
    email: string;

    @ApiProperty({ example: '+34123456789', description: 'Phone number' })
    phone: string;

    @ApiProperty({ example: 'strongPassword123', description: 'Password' })
    password: string;

    @ApiProperty({ example: 'user.png', description: 'Filename of the avatar', required: false })
    image?: string;

    @ApiProperty({ example: 'token_string', description: 'Notification token for push', required: false })
    notification_token?: string;
}