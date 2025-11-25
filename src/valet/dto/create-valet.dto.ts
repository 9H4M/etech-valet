import { IsArray, IsEnum, IsInt, IsOptional, IsPhoneNumber, IsString } from "class-validator";
import { CustomerType } from "src/pricings/enums/customer-type.enum";
import { PlateType } from "../enums/plate-type.enum";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class CreateValetDto {

    @IsEnum(PlateType)
    plateType: PlateType;

    @IsString()
    plateNumber: string;

    @IsEnum(CustomerType)
    customerType: CustomerType;

    @IsInt()
    @IsOptional()
    cardNumber?: number;

    @IsPhoneNumber('SA')
    @IsOptional()
    customerMobileNumber?: string;

    @IsInt()
    entryGateId: number;

    @IsArray()
    @IsOptional()
    @IsInt({ each: true })
    serviceIds?: number[];

    @IsArray()
    @IsOptional()
    imagePaths?: string[];

}
