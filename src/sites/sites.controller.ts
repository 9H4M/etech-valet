import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SitesService } from './sites.service';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';
import { BaseController } from 'src/common/base.controller';
import { Site } from './entities/site.entity';

@Controller('sites')
export class SitesController extends BaseController<Site> {
  constructor(private sitesService: SitesService) {
    super(sitesService)
  }

  @Post('/new')
  create(@Body() dto: CreateSiteDto) {
    return this.sitesService.create(dto);
  }

  @Patch()
  update(@Body() dto: UpdateSiteDto) {
    return this.sitesService.update(dto);
  }
}
