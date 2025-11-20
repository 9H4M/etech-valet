import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query } from '@nestjs/common';
import { PricingsService } from './pricings.service';
import { CreatePricingDto } from './dto/create-pricing.dto';
import { UpdatePricingDto } from './dto/update-pricing.dto';
import { BaseController } from 'src/common/base.controller';
import { Pricing } from './entities/pricing.entity';
import { ReorderPricingsDto } from './dto/reorder-pricing.dto';
import { PaginationDto } from 'src/common/dtos/pagination.dto';
import { OrderedPricingsQueryDto } from './dto/ordered-pricing.dto';

@Controller('pricings')
export class PricingsController extends BaseController<Pricing> {
  constructor(private readonly pricingsService: PricingsService) {
    super(pricingsService)
  }

  @Post('/new')
  create(@Body() createPricingDto: CreatePricingDto) {
    return this.pricingsService.create(createPricingDto);
  }
  @Patch()
  update(@Body() updatePricingDto: UpdatePricingDto) {
    return this.pricingsService.update(updatePricingDto);
  }

  @Post('reorder')
  async reorderPricings(@Body() reorderDto: ReorderPricingsDto): Promise<Pricing[]> {
    await this.pricingsService.reorderPricings(reorderDto.pricingIds);
    return this.pricingsService.findAll()
  }

  @Get('ordered')
  async orderedPricings(@Query() query: OrderedPricingsQueryDto): Promise<Pricing[]> {
    return await this.pricingsService.findOrdered(query.gate, query.site)
  }
}
