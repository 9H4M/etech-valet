import { IsEmail, IsPhoneNumber, IsString, MinLength } from 'class-validator';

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
}