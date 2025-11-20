import { Transform } from "class-transformer";
import { IsInt, IsOptional } from "class-validator";

export class OrderedPricingsQueryDto {
    @IsOptional()
    @IsInt()
    @Transform(({ value }) => value ? parseInt(value, 10) : undefined)
    gate?: number;

    @IsOptional()
    @IsInt()
    @Transform(({ value }) => value ? parseInt(value, 10) : undefined)
    site?: number;
}