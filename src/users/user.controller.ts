import { Controller, Post, Body, UseGuards, Get } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UsersService } from './user.service';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { BaseController } from 'src/common/base.controller';
import { User } from './entities/user.entity';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController extends BaseController<User> {
    constructor(private usersService: UsersService) {
        super(usersService)
    }

    @Post('/new')
    create(@Body() payload: CreateUserDto) {
        return this.usersService.create(payload);
    }
    @Post('/change-password')
    changePassword(@Body() payload: ChangePasswordDto) {
        return this.usersService.changePassword(payload.userId, payload.currentPassword, payload.newPassword)
    }
}