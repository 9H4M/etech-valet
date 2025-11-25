import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base.service';
import { SiteService } from './entities/site-service.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class SiteServiceService extends BaseService<SiteService> {
  constructor(
    @InjectRepository(SiteService)
    private readonly siteServiceRepo: Repository<SiteService>
  ) {
    super(siteServiceRepo)
  }
}