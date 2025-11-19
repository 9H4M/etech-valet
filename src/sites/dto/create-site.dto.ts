import {
    IsBoolean,
    IsEnum,
    IsInt,
    IsNumber,
    IsOptional,
    IsString,
} from 'class-validator';
import { ProfitShare } from '../enums/profit-share.enum';

export class CreateSiteDto {
    @IsInt()
    id: number;

    @IsString()
    name: string;

    @IsInt()
    companyId: number;

    @IsEnum(ProfitShare, { message: 'Profit share type must be fixed, percentage, or both' })
    profitShareType: ProfitShare;

    @IsOptional()
    @IsNumber()
    fixedValue?: number;

    @IsOptional()
    @IsNumber()
    percentage?: number;

    @IsString()
    address: string;

    @IsBoolean()
    active: boolean;

}