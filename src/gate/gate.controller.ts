import { Controller, Post, Body, Patch } from '@nestjs/common';
import { GateService } from './gate.service';
import { CreateGateDto } from './dto/create-gate.dto';
import { UpdateGateDto } from './dto/update-gate.dto';
import { BaseController } from 'src/common/base.controller';
import { Gate } from './entities/gate.entity';

@Controller('gate')
export class GateController extends BaseController<Gate> {
  constructor(private readonly gateService: GateService) {
    super(gateService)
  }

  @Post('/new')
  create(@Body() createGateDto: CreateGateDto) {
    return this.gateService.create(createGateDto);
  }

  @Patch()
  update(@Body() updateGateDto: UpdateGateDto) {
    return this.gateService.update(updateGateDto);
  }
}
