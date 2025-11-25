import { PartialType } from '@nestjs/swagger';
import { UpdateValetDto } from './update-valet.dto';
import { IsString } from 'class-validator';

export class ParkValetDto extends PartialType(UpdateValetDto) {
    @IsString()
    parkingSpot: string
}