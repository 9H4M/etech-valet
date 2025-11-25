import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base.service';
import { Service } from './entities/service.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ServicesService extends BaseService<Service> {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>
  ) {
    super(serviceRepo)
  }
}
