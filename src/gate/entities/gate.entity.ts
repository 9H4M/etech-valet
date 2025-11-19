import { BaseEntity } from "src/common/base.entity";
import { Site } from "src/sites/entities/site.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('gates')
export class Gate extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string

    @Column()
    siteId: number

    @Column()
    isActive: boolean

    @ManyToOne(() => Site, site => site.gates)
    site: Site

}
