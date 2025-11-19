import { IsBoolean, IsInt, IsString } from "class-validator";

export class CreateGateDto {
    @IsString()
    name: string
    @IsInt()
    siteId: number
}
