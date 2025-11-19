import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany } from 'typeorm';
import { Role } from '../enums/role.enum';
import { BaseEntity } from 'src/common/base.entity';
import { Site } from 'src/sites/entities/site.entity';

@Entity('users')
export class User extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column({ unique: true })
    username: string;

    @Column({ unique: true })
    phoneNumber: string

    @Column()
    password: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ enum: Role })
    role: Role;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @ManyToMany(() => Site, site => site.users)
    sites: Site[]

    toJSON() {
        const { password, ...userWithoutPassword } = this;
        return userWithoutPassword;
    }
}