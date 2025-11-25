import { IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateValetDto {
    @IsUUID()
    valetId: string

    @IsString()
    @IsOptional()
    note: string
}
