import { PartialType } from '@nestjs/swagger';
import { CreateSiteDto } from './create-site.dto';
import { IsInt } from 'class-validator';

export class UpdateSiteDto extends PartialType(CreateSiteDto) {
    @IsInt()
    id: number;
}
