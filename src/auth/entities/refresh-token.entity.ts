import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { BaseEntity } from 'src/common/base.entity';

@Entity('refresh_tokens')
export class RefreshToken extends BaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ length: 512 })
    tokenHash: string; // bcrypt hash of the refresh token

    @ManyToOne(() => User, (u) => u.id, { onDelete: 'CASCADE' })
    user: User;

    @Column({ type: 'timestamptz' })
    expiresAt: Date;

    @Column({ default: false })
    revoked: boolean;

    @CreateDateColumn()
    createdAt: Date;
}