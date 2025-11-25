import { Controller, Post, Body, UseInterceptors, UploadedFiles, Get, Param, ParseUUIDPipe, NotFoundException, BadRequestException, NotAcceptableException } from '@nestjs/common';
import { ValetService } from './valet.service';
import { CreateValetDto } from './dto/create-valet.dto';
import { BaseController } from 'src/common/base.controller';
import { Valet } from './entities/valet.entity';
import { FilesInterceptor } from '@nestjs/platform-express';
import { User } from 'src/users/entities/user.entity';
import { GetUser } from 'src/auth/decorators/get-user.decorator';
import { Public } from 'src/auth/decorators/public.decorator';
import { PricingsService } from 'src/pricings/pricings.service';
import { DateUtils } from 'src/common/utils/date.utils';
import { ValetStatus } from './enums/valet-status.enum';
import { UpdateValetDto } from './dto/update-valet.dto';
import { ParkValetDto } from './dto/park-valet.dto';
import { ValetReceiptLine } from './entities/receipt-line.entity';
import { ApiConsumes } from '@nestjs/swagger';

@Controller('valet')
export class ValetController extends BaseController<Valet> {
  constructor(private readonly valetService: ValetService, private readonly pricingService: PricingsService) {
    super(valetService)
  }

  @Post('new')
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FilesInterceptor('files', 10))
  async create(@Body() createValetDto: CreateValetDto, @UploadedFiles() files: Express.Multer.File[]) {
    const paths = this.valetService.saveFiles('valets', files)
    createValetDto.imagePaths = await paths
    return await this.valetService.create(createValetDto);
  }

  @Post('pickup')
  async pickup(@Body() dto: UpdateValetDto, @GetUser() user: User) {
    return await this.valetService.pickup(dto.valetId, user)
  }

  @Post('park')
  async park(@Body() dto: ParkValetDto, @GetUser() user: User) {
    return await this.valetService.park(dto.valetId, user, dto.parkingSpot, dto.note)
  }

  @Public()
  @Get('recall/:id')
  async recall(@Param('id', ParseUUIDPipe) valetId: string, gateId: number) {
    const valet = await this.valetService.findOne({ where: { id: valetId } })
    if (!valet) {
      throw new NotFoundException('Valet Request Doesn\'t Exist')
    }
    if (valet.status != ValetStatus.Parked) {
      throw new NotAcceptableException("Car Hasn't Been Parked Yet")
    }
    const pricingRule = await this.pricingService.getPricing(valet.customerType, DateUtils.getWeekDayFromDate(valet.createdAt), valet.entryGate.siteId, valet.entryGateId)
    this.valetService.generateReciept(valet, pricingRule)
    return await this.valetService.recall(valetId, gateId)
  }

  @Get('deliver/:id')
  async deliver(@Param('id', ParseUUIDPipe) valetId: string, @GetUser() user: User) {
    const valet = await this.valetService.findOne({ where: { id: valetId } })
    if (!valet) {
      throw new NotFoundException('Valet Request Doesn\'t Exist')
    }
    if (valet.status != ValetStatus.Recalled) {
      throw new NotAcceptableException("Car Hasn't Been Recalled Yet")
    }
    return await this.valetService.deliver(valetId, user)
  }

  @Get('reciept')
  async reciept(@Param('id', ParseUUIDPipe) valetId: string): Promise<ValetReceiptLine[]> {
    const valet = await this.valetService.findOne({ where: { id: valetId }, relations: ['receipt'] })
    if (!valet) {
      throw new NotFoundException('Valet Request Doesn\'t Exist')
    }
    if (valet.status! in [ValetStatus.Recalled, ValetStatus.Deliverd]) {
      throw new BadRequestException("Vehicle Must Be Recalled To Generate The Reciept")
    }
    return valet.receipt
  }


}
