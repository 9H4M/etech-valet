import { IsInt, IsString } from 'class-validator';

export class UpdateGateDto {
    @IsInt()
    id: number

    @IsString()
    name: string
}
