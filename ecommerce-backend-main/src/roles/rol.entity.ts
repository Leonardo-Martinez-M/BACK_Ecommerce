import { User } from "../users/user.entity";
import { Column, Entity, ManyToMany, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity({ name: 'roles' })
export class Rol {

    @PrimaryColumn()
    id: number;

    @Column({ unique: true })
    name: string

    @Column()
    image: string

    @Column()
    route: string

    @CreateDateColumn()
    created_at: Date;

    @UpdateDateColumn()
    updated_at: Date;

    @ManyToMany(() => User, (user) => user.roles)
    users: User[];

}