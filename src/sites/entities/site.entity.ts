import { Check, Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ProfitShare } from "../enums/profit-share.enum";
import { Company } from "src/companies/entities/company.entity";
import { User } from "src/users/entities/user.entity";
import { BaseEntity } from "src/common/base.entity";
import { Gate } from "src/gate/entities/gate.entity";
import { Pricing } from "src/pricings/entities/pricing.entity";
import { SiteService } from "src/site-service/entities/site-service.entity";

@Entity('sites')
export class Site extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string

    @Column()
    companyId: number;

    @Column({ enum: ProfitShare })
    profitShareType: ProfitShare

    @Column({ nullable: true })
    fixedValue?: number;

    @OneToMany(() => SiteService, siteService => siteService.site)
    services: SiteService[];

    @Column({ nullable: true })
    @Check(`"percentage" <= 100`)
    percentage?: number;

    @Column()
    address: string;

    @Column()
    active: boolean

    @ManyToOne(() => Company, company => company.sites)
    company: Company;

    @OneToMany(() => Gate, gate => gate.site)
    gates: Gate[]

    @ManyToMany(() => User, user => user.sites)
    @JoinTable()
    users: User[]

    @OneToMany(() => Pricing, pricing => pricing.site)
    pricings: Pricing[]

}

