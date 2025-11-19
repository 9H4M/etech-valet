// src/database/seed.service.ts
import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { Role } from 'src/users/enums/role.enum';
import { UsersService } from 'src/users/user.service';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
    constructor(
        private readonly usersService: UsersService,
    ) { }

    async onApplicationBootstrap() {
        await this.seedAdminUser();
    }

    async seedAdminUser() {
        try {
            const adminExists = await this.usersService.findOne({
                where: { email: 'admin@example.com' }
            });

            if (adminExists) {
                console.log('Admin user already exists');
                return;
            }

            this.usersService.create({
                username: "admin",
                email: 'admin@example.com',
                password: 'admin123',
                phoneNumber: "502686215",
                role: Role.Admin
            });

            console.log('🎉 Admin user seeded successfully!');
            console.log('📧 Email: admin@example.com');
            console.log('🔑 Password: admin123');
        } catch (error) {
            console.error('Error seeding admin user:', error);
        }
    }
}