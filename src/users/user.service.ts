import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { BaseService } from 'src/common/base.service';

@Injectable()
export class UsersService extends BaseService<User> {
    constructor(
        @InjectRepository(User)
        private readonly usersRepo: Repository<User>
    ) {
        super(usersRepo);
    }

    async create(dto: Partial<User>) {
        const exists = await this.usersRepo.findOne({ where: { email: dto.email } });
        if (exists) throw new BadRequestException('Email already registered');
        const salt = await bcrypt.genSalt(10);
        dto.password = await bcrypt.hash(dto.password!, salt);
        return super.create(dto)
    }

    async findByEmail(email: string) {
        return this.usersRepo.findOne({ where: { email }, relations: ['roles'] });
    }

    async findById(id: number) {
        const u = await this.usersRepo.findOne({ where: { id }, relations: ['roles'] });
        if (!u) throw new NotFoundException('User not found');
        return u;
    }

    async changePassword(userId: number, currentPassword: string, newPassword: string): Promise<void> {
        const user = await this.findById(userId);
        if (!user) throw new NotFoundException('User not found');

        // Check old password
        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) throw new BadRequestException('Old password is incorrect');

        // Hash new password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);

        await this.usersRepo.update(userId, { password: hashedPassword })

    }





}