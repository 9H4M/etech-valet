import { Module } from '@nestjs/common';
import { SiteServiceService } from './site-service.service';
import { SiteServiceController } from './site-service.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SiteService } from './entities/site-service.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SiteService])],
  controllers: [SiteServiceController],
  providers: [SiteServiceService],
  exports: [SiteServiceService]
})
export class SiteServiceModule { }
