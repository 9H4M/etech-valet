import { Injectable } from '@nestjs/common';
import { Company } from './entities/company.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from 'src/common/base.service';

@Injectable()
export class CompaniesService extends BaseService<Company> {
  constructor(@InjectRepository(Company) private companiesRepo: Repository<Company>) {
    super(companiesRepo)
  }
}
