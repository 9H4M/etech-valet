import { IsArray, IsInt } from "class-validator";

export class ReorderPricingsDto {
    @IsArray()
    @IsInt({ each: true })
    pricingIds: number[];
}