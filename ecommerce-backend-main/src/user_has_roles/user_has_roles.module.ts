import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserHasRoles } from './user_has_roles.entity';
import { UserHasRolesService } from './user_has_roles.service';
import { UserHasRolesController } from './user_has_roles.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserHasRoles])],
  providers: [UserHasRolesService],
  controllers: [UserHasRolesController],
  exports: [UserHasRolesService],
})
export class UserHasRolesModule { }
