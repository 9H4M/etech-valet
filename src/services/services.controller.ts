import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { BaseController } from 'src/common/base.controller';
import { Service } from './entities/service.entity';

@Controller('services')
export class ServicesController extends BaseController<Service> {
  constructor(private readonly servicesService: ServicesService) {
    super(servicesService)
  }

  @Post('new')
  create(@Body() createServiceDto: CreateServiceDto) {
    return this.servicesService.create(createServiceDto);
  }

  @Patch(':id')
  update(@Body() updateServiceDto: UpdateServiceDto) {
    return this.servicesService.update(updateServiceDto);
  }

}
