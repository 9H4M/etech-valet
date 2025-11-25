import { BaseEntity } from "src/common/base.entity";
import { Service } from "src/services/entities/service.entity";
import { Site } from "src/sites/entities/site.entity";
import { Valet } from "src/valet/entities/valet.entity";
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";

@Entity()
@Unique(['serviceId', 'siteId'])
export class SiteService extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    serviceId: number;
    @ManyToOne(() => Service, service => service.sites)
    service: Service;

    @Column()
    siteId: number;
    @ManyToOne(() => Site, site => site.services)
    site: Site;

    @Column({ default: true })
    isActive: boolean;

    @ManyToMany(() => Valet, valet => valet.services)
    valets: Valet[]

    @Column()
    servicePrice: number;
}