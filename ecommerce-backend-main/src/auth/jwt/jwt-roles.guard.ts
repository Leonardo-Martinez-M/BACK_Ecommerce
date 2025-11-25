import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtRole } from './jwt-role';

@Injectable()
export class JwtRolesGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<JwtRole[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest();

    // Debug: log what we have
    // Debug: log what we have
    // console.log('DEBUG JwtRolesGuard (Raw Input):', {
    //   requiredRoles,
    //   userRoles: user?.roles,
    //   user: user
    // });

    // const roleMap = {
    //   'SUPERADMIN': 1,
    //   'ADMIN': 2,
    //   'CLIENT': 3,
    // };

    // const requiredRoleIds = requiredRoles.map(role => roleMap[role]);
    const requiredRoleIds = requiredRoles;

    // Check if user roles are objects (populated) or just IDs
    const userRoleIds = user?.roles?.map(role => typeof role === 'object' ? role.id : role) || [];

    const hasRole = requiredRoleIds.some((id) => userRoleIds.includes(id));

    if (!hasRole) {
      console.log(`Access denied: required IDs [${requiredRoleIds}], user has IDs [${userRoleIds}]`);
    }

    return hasRole;
  }
}