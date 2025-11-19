import { IsInt, IsPhoneNumber, IsString } from "class-validator";

export class CreateCompanyDto {
    @IsInt()
    id: number

    @IsString()
    name: string;

    @IsString()
    shortName: string;

    @IsString()
    contactPerson: string;

    @IsPhoneNumber('SA')
    phoneNumber: string

    @IsString()
    commercialRegistration: string;
}
