import { ApiProperty } from '@nestjs/swagger';

export class AssignRoleDto {
    @ApiProperty({ example: 1, description: 'User ID' })
    id_user: number;

    @ApiProperty({ example: 1, description: 'Role ID' })
    id_rol: number;
}
