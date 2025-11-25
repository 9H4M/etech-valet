import { IsNumber, IsPositive, IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateSiteServiceDto {
    @IsNumber()
    serviceId: number;

    @IsNumber()
    siteId: number;

    @IsNumber()
    @IsPositive()
    servicePrice: number;

    @IsOptional()
    @IsBoolean()
    isActive?: boolean;

}