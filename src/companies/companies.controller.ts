import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { BaseController } from 'src/common/base.controller';
import { Company } from './entities/company.entity';

@Controller('companies')
export class CompaniesController extends BaseController<Company> {
  constructor(private companiesService: CompaniesService) {
    super(companiesService)
  }

  @Post('/new')
  create(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companiesService.create(createCompanyDto);
  }

  @Patch()
  update(@Body() updateCompanyDto: UpdateCompanyDto) {
    return this.companiesService.update(updateCompanyDto);
  }
}
