import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SiteServiceService } from './site-service.service';
import { CreateSiteServiceDto } from './dto/create-site-service.dto';
import { UpdateSiteServiceDto } from './dto/update-site-service.dto';
import { BaseController } from 'src/common/base.controller';
import { SiteService } from './entities/site-service.entity';

@Controller('site-service')
export class SiteServiceController extends BaseController<SiteService> {
  constructor(private readonly siteServiceService: SiteServiceService) {
    super(siteServiceService)
  }

  @Post()
  create(@Body() createSiteServiceDto: CreateSiteServiceDto) {
    return this.siteServiceService.create(createSiteServiceDto);
  }

  @Patch(':id')
  update(@Body() updateSiteServiceDto: UpdateSiteServiceDto) {
    return this.siteServiceService.update(updateSiteServiceDto);
  }
}
