import { Injectable } from '@nestjs/common';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';
import { BaseService } from 'src/common/base.service';
import { Site } from './entities/site.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class SitesService extends BaseService<Site> {
  constructor(
    @InjectRepository(Site)
    private readonly sitesRepo: Repository<Site>
  ) {
    super(sitesRepo);
  }
}
