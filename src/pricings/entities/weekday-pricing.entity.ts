import { BaseEntity } from "src/common/base.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { WeekDay } from "../enums/week-day.enum";
import { Pricing } from "./pricing.entity";

@Entity()
export class WeekDayPricing extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: "enum", enum: WeekDay })
    dayOfWeek: WeekDay;

    @Column()
    pricingId: number;

    @ManyToOne(() => Pricing, pricing => pricing.activeDays)
    pricing: Pricing;
}