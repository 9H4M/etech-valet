import { BaseEntity } from "src/common/base.entity";
import { Pricing } from "src/pricings/entities/pricing.entity";
import { Site } from "src/sites/entities/site.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('gates')
export class Gate extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string

    @Column()
    siteId: number

    @Column({ default: true })
    isActive: boolean

    @ManyToOne(() => Site, site => site.gates)
    site: Site

    @OneToMany(() => Pricing, pricing => pricing.gate)
    pricings: Pricing[]
}
