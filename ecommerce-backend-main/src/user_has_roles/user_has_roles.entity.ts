import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from 'src/users/user.entity';
import { Rol } from 'src/roles/rol.entity';

@Entity('user_has_roles')
export class UserHasRoles {

  @PrimaryColumn()
  id_user: number;

  @PrimaryColumn()
  id_rol: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => User, (user) => user.roles)
  @JoinColumn({ name: 'id_user' })
  user: User;

  @ManyToOne(() => Rol, (rol) => rol.users)
  @JoinColumn({ name: 'id_rol' })
  rol: Rol;

}
