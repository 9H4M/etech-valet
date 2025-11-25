import { Module } from '@nestjs/common';
import { PricingsService } from './pricings.service';
import { PricingsController } from './pricings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pricing } from './entities/pricing.entity';
import { WeekDayPricing } from './entities/weekday-pricing.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pricing, WeekDayPricing])],
  controllers: [PricingsController],
  providers: [PricingsService],
  exports: [PricingsService]
})
export class PricingsModule { }
