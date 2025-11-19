import { IsEmail, IsEnum, IsPhoneNumber, IsString, MinLength } from 'class-validator';
import { Role } from '../enums/role.enum';

export class CreateUserDto {
    @IsString()
    @MinLength(3)
    userName: string;

    @IsEmail()
    email: string;

    @IsPhoneNumber('SA')
    phoneNumber: string

    @IsString()
    @MinLength(8)
    password: string;

    @IsEnum(Role)
    role: Role
}