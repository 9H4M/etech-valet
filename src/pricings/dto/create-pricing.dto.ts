import {
    IsBoolean,
    IsEnum,
    IsInt,
    IsNumber,
    IsOptional,
    Min,
    ValidateNested,
    ArrayNotEmpty,
    IsArray,
    IsNotEmpty,
} from 'class-validator';
import { CustomerType } from '../enums/customer-type.enum';
import { PricingType } from '../enums/pricing.enum';
import { WeekDay } from '../enums/week-day.enum';

export class CreatePricingDto {
    @IsOptional()
    @IsEnum(CustomerType)
    customerType?: CustomerType;

    // Valet Pricing
    @IsBoolean()
    valetEnabled: boolean;

    @IsOptional()
    @IsEnum(PricingType)
    valetPricingType?: PricingType;

    @IsOptional()
    @IsNumber()
    @Min(0)
    valetValue?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    valetMaxValue?: number;

    // Parking Pricing
    @IsBoolean()
    parkingEnabled: boolean;

    @IsOptional()
    @IsEnum(PricingType)
    parkingPricingType?: PricingType;

    @IsOptional()
    @IsNumber()
    @Min(0)
    parkingValue?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    parkingMaxValue?: number;

    @IsOptional()
    @IsInt()
    @Min(0, { message: "Value Is Greater Than 0" })
    FreeMinutes?: number;

    @IsArray()
    @IsNotEmpty()
    @IsEnum(WeekDay, { each: true })
    weekDays?: WeekDay[];

    @IsOptional()
    @IsInt()
    siteId: number;

    @IsOptional()
    @IsInt()
    gateId?: number;
}