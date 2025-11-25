import { BadRequestException, Injectable, InternalServerErrorException, MethodNotAllowedException, NotAcceptableException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { existsSync, mkdirSync, writeFileSync } from 'fs';
import { BaseService } from 'src/common/base.service';
import { ValetStatus } from './enums/valet-status.enum';
import { DeepPartial, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Valet } from './entities/valet.entity';

import { join } from 'path';
import { PricingRule } from 'src/pricings/types/pricing-rule.type';
import { PricingType } from 'src/pricings/enums/pricing.enum';
import { Gate } from 'src/gate/entities/gate.entity';
import { SiteService } from 'src/site-service/entities/site-service.entity';
import { ValetNote } from './entities/note-valet.entity';

@Injectable()
export class ValetService extends BaseService<Valet> {
  constructor(
    @InjectRepository(Valet)
    private valetRepo: Repository<Valet>,

    @InjectRepository(Gate)
    private entryGateRepo: Repository<Gate>,

    @InjectRepository(SiteService)
    private siteServiceRepo: Repository<SiteService>,

    @InjectRepository(ValetNote)
    private noteRepo: Repository<ValetNote>
  ) {
    super(valetRepo)
  }
  async create(payload: Partial<Valet> & { siteServiceIds?: number[] }): Promise<Valet> {

    const entryGate = await this.entryGateRepo.findOne({
      where: { id: payload.entryGateId },
      relations: ['site'],
    });

    if (!entryGate) {
      throw new NotFoundException('Entry gate not found');
    }

    const siteId = entryGate.site.id;

    let siteServices = [];

    if (payload.siteServiceIds?.length) {
      siteServices = await this.siteServiceRepo.find({
        where: payload.siteServiceIds.map(id => ({
          serviceId: id,
          siteId,
        })),
      });

      const foundIds = siteServices.map(s => s.serviceId);
      const missing = payload.siteServiceIds.filter(id => !foundIds.includes(id));

      if (missing.length > 0) {
        throw new BadRequestException(
          `These services are not available at this site: ${missing.join(', ')}`
        );
      }
    }

    const valet = this.valetRepo.create({
      ...payload,
      services: siteServices,
      status: ValetStatus.Created
    });

    return await this.valetRepo.save(valet);
  }

  async pickup(valetId: string, user: Partial<User>): Promise<Valet> {
    const valet = await this.valetRepo.findOneBy({ id: valetId })
    if (!valet) {
      throw new BadRequestException('Couldn\'t find requested valet')
    }
    if (valet.status != ValetStatus.Created) {
      throw new BadRequestException('Car was already picked')
    }
    console.log(user)
    return this.update({
      id: valetId,
      parkedById: user.id,
      pickedUpAt: new Date(),
      status: ValetStatus.PickedUp,
    })
  }

  async recall(valetId: string, gateId: number): Promise<Valet> {
    const valet = await this.valetRepo.findOneBy({ id: valetId })
    if (!valet) {
      throw new NotFoundException('Couldn\'t find requested valet')
    }
    if (valet.status != ValetStatus.Parked) {
      throw new NotAcceptableException('Car isn\'t parked yet')
    }
    return this.update({
      id: valetId,
      status: ValetStatus.Recalled,
      exitGateId: gateId
    })
  }

  async deliver(valetId: string, user: Partial<User>) {
    const valet = await this.valetRepo.findOneBy({ id: valetId })
    if (!valet) {
      throw new NotFoundException('Couldn\'t find requested valet')
    }
    if (valet.status != ValetStatus.Recalled) {
      throw new NotAcceptableException('Car isn\'t recalled yet')
    }
    return this.update({
      id: valetId,
      status: ValetStatus.Recalled,
      deliveredAt: new Date(),
      deliveredById: user.id
    })

  }

  async park(valetId: string, user: Partial<User>, parkingSpot: string, note: string): Promise<Valet> {
    const valet = await this.valetRepo.findOneBy({ id: valetId })
    if (!valet) {
      throw new NotFoundException('Couldn\'t find requested valet')
    }
    if (valet.status != ValetStatus.PickedUp) {
      throw new NotAcceptableException('Car wasn\'t picked up')
    }
    if (user.id != valet.parkedById) {
      throw new UnauthorizedException('Parking requires prior pickup by the associated account.')
    }
    this.noteRepo.create({
      note,
      valetId,
      valetStatus: ValetStatus.Parked,
    })

    return this.update({
      id: valetId,
      status: ValetStatus.Parked,
      parkingSpot,
      parkedAt: new Date(),
      parkedBy: user,
    })
  }

  private async calculateHourlyPrice(durationHrs: number, hourlyPrice: number, maxPricePerDay: number) {
    const fullDays = Math.floor(durationHrs / 24);
    const remainingHours = durationHrs % 24;
    const fullDaysCost = fullDays * maxPricePerDay;
    const remainingCost = Math.min(remainingHours * hourlyPrice, maxPricePerDay);
    return fullDaysCost + remainingCost;
  }

  async generateReciept(valet: Partial<Valet>, rule: PricingRule): Promise<void> {

    const durationHr = ((valet.recalledAt.getTime() - valet.createdAt.getTime()) / (1000 * 60 * 60)) - (rule.freeMinutes / 60);

    const valetFee = (
      rule.valetPricingType === PricingType.fixedAmount
        ? rule.valetValue
        : this.calculateHourlyPrice(durationHr, rule.valetValue, rule.valetMaxValue)
    )

    const parkingFee = (
      rule.parkingPricingType == PricingType.fixedAmount
        ? rule.parkingValue
        : this.calculateHourlyPrice(durationHr, rule.parkingValue, rule.parkingMaxValue)
    )

    const servicePrices = valet.services.map(ss => ({
      name: ss.service.name, value: ss.servicePrice
    }));


    this.update({
      receipt: [
        { name: "Valet", value: await valetFee },
        { name: "Parking", value: await parkingFee },
        ...servicePrices
      ]
    })
  }

  async saveFiles(folder: string, files: Express.Multer.File | Express.Multer.File[]): Promise<string[]> {
    const basePath = join(__dirname, '../../../uploads');
    if (!files || (Array.isArray(files) && !files.length)) {
      throw new InternalServerErrorException('No files provided');
    }

    const fileArray = Array.isArray(files) ? files : [files];
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '-');
    const uploadPath = join(basePath, folder, today); // Added folder to path

    // Create directory if it doesn't exist
    if (!existsSync(uploadPath)) {
      mkdirSync(uploadPath, { recursive: true });
    }

    const filePaths: string[] = [];

    for (const file of fileArray) {
      const ext = file.originalname.split('.').pop();
      const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const fullPath = join(uploadPath, filename);

      writeFileSync(fullPath, file.buffer);

      // Store the path that will be accessible via HTTP
      filePaths.push(`/uploads/${folder}/${today}/${filename}`);
    }

    return filePaths;
  }

}
