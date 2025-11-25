import { BaseEntity } from "src/common/base.entity";
import { SiteService } from "src/site-service/entities/site-service.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Service extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true })
    name: string

    @OneToMany(() => SiteService, siteService => siteService.site)
    sites: SiteService[]
}
