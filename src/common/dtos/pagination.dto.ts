import { IsInt, IsOptional } from "class-validator"

export class PaginationDto {
    @IsOptional()
    @IsInt()
    skip?: number

    @IsOptional()
    @IsInt()
    take?: number
}