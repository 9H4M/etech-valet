import { BaseEntity } from "src/common/base.entity";
import { Check, Column, CreateDateColumn, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { CustomerType } from "../enums/customer-type.enum";
import { PricingType } from "../enums/pricing.enum";
import { WeekDayPricing } from "./weekday-pricing.entity";
import { Site } from "src/sites/entities/site.entity";
import { Gate } from "src/gate/entities/gate.entity";

@Entity()
@Check('CHK_GATE_SITE', `("siteId" IS NOT NULL) OR ("gateId" IS NOT NULL)`)
export class Pricing extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: 'int' })
    order: number;

    @Column({ nullable: true })
    customerType: CustomerType

    // Valet Pricing
    @Column()
    valetEnabled: boolean

    @Column({ nullable: true })
    valetPricingType: PricingType

    @Column({ nullable: true })
    valetValue: number

    @Column({ nullable: true })
    valetMaxValue: number

    // Parking Pricing
    @Column()
    parkingEnabled: boolean

    @Column({ nullable: true })
    parkingPricingType: PricingType

    @Column({ nullable: true })
    parkingValue: number

    @Column({ nullable: true })
    parkingMaxValue: number

    @Column({ default: 0 })
    freeMinutes: number

    @OneToMany(() => WeekDayPricing, wdp => wdp.pricing)
    activeDays: WeekDayPricing[]

    @Column({ nullable: true })
    siteId: number

    @ManyToOne(() => Site, site => site.pricings, { nullable: true })
    site: Site

    @Column({ nullable: true })
    gateId: number
    @ManyToOne(() => Gate, gate => gate.pricings, { nullable: true })
    gate: Gate

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date
}