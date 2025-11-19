import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UsersService } from './user.service';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Post('/new')
    create(@Body() payload: CreateUserDto) {
        return this.usersService.create(payload);
    }
    @Post('/change-password')
    changePassword(@Body() payload: ChangePasswordDto) {
        return this.usersService.changePassword(payload.userId, payload.currentPassword, payload.newPassword)
    }
}