import { BadRequestException, Injectable } from '@nestjs/common';
import { BaseService } from 'src/common/base.service';
import { Pricing } from './entities/pricing.entity';
import { DeepPartial, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomerType } from './enums/customer-type.enum';
import { WeekDay } from './enums/week-day.enum';
import { PricingRule } from './types/pricing-rule.type';

@Injectable()
export class PricingsService extends BaseService<Pricing> {
  constructor(
    @InjectRepository(Pricing)
    private pricingRepo: Repository<Pricing>
  ) {
    super(pricingRepo)
  }

  async create(payload: DeepPartial<Pricing>): Promise<Pricing> {
    const { siteId, gateId } = payload
    if (!siteId && !gateId) {
      throw new BadRequestException('Pricing must belong to either a site or a gate');
    }
    const whereCondition = siteId ? { siteId } : { gateId };
    const count = await this.pricingRepo.count({ where: whereCondition });
    payload.order = count + 1
    return super.create(payload)
  }

  async reorderPricings(pricingIds: number[]) {
    if (!pricingIds.length) {
      throw new BadRequestException('Pricing Array Is Empty!');
    }

    // Fetch all pricings in the provided list
    const existingPricings = await this.pricingRepo.find({
      where: { id: In(pricingIds) },
      select: ['id', 'siteId', 'gateId']
    });

    if (existingPricings.length !== pricingIds.length) {
      const foundIds = existingPricings.map(p => p.id);
      const missing = pricingIds.filter(id => !foundIds.includes(id));

      throw new BadRequestException(
        `Pricing IDs ${missing.join(', ')} do not exist`
      );
    }

    // Use the first pricing as reference
    const first = existingPricings[0];
    const referenceType = first.siteId ? 'siteId' : 'gateId';
    const referenceId = first.siteId || first.gateId;

    // Ensure ALL pricings belong to the same site/gate
    const invalid = existingPricings.filter(
      p => (p.siteId || p.gateId) !== referenceId
    );

    if (invalid.length > 0) {
      throw new BadRequestException(
        `All pricing IDs must belong to ${referenceType} ${referenceId}`
      );
    }

    // Now update orders in given order
    await Promise.all(
      pricingIds.map((id, index) => {
        return this.pricingRepo.update(id, { order: index + 1 });
      })
    );
    return await this.findOrdered(first.gateId, first.siteId)
  }

  async findOrdered(gateId?: number, siteId?: number) {
    if ((!gateId && !siteId) || (gateId && siteId)) {
      throw new BadRequestException('You must provide either gate or site');
    }
    return this.pricingRepo.find({
      where: { gateId, siteId },
      order: { order: "DESC" }
    })
  }

  async getPricing(customerType: CustomerType, weekDay: WeekDay, siteId: number, gateId: number): Promise<PricingRule> {
    const gatepricings = await this.pricingRepo.find({
      where: { gateId, customerType: In([customerType, null]), activeDays: { dayOfWeek: weekDay } },
      order: { order: "DESC" }
    })

    const sitepricings = await this.pricingRepo.find({
      where: { siteId, customerType: In([customerType, null]), activeDays: { dayOfWeek: weekDay } },
      order: { order: "DESC" }
    })

    const pricings = [...gatepricings, ...sitepricings]

    const rule: PricingRule = {
      valetPricingType: null,  // if you allow null
      valetValue: 0,
      valetMaxValue: 0,
      parkingPricingType: null,
      parkingValue: 0,
      parkingMaxValue: 0,
      freeMinutes: 0
    };


    for (const pricing of pricings) {
      if (!rule.valetPricingType && pricing.valetEnabled) {
        rule.valetPricingType = pricing.valetPricingType
        rule.valetValue = pricing.valetValue
        rule.valetMaxValue = pricing.valetMaxValue
      }
      if (!rule.parkingPricingType && pricing.parkingEnabled) {
        rule.parkingPricingType = pricing.parkingPricingType
        rule.parkingValue = pricing.parkingValue
        rule.parkingMaxValue = pricing.parkingMaxValue
      }
      if (!rule.freeMinutes && pricing.freeMinutes) {
        rule.freeMinutes = pricing.freeMinutes
      }
      if (rule.valetPricingType && rule.parkingPricingType)
        break;
    }
    return rule
  }
}
