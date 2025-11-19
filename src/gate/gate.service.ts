import { Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base.service';
import { Gate } from './entities/gate.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class GateService extends BaseService<Gate> {
  constructor(
    @InjectRepository(Gate)
    private readonly gatesRepo: Repository<Gate>

  ) {
    super(gatesRepo)
  }
}
