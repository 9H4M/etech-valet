import { BaseEntity } from "src/common/base.entity";
import { Site } from "src/sites/entities/site.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('companies')
export class Company extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column({ unique: true })
    name: string;

    @Column({ unique: true })
    shortName: string;

    @Column()
    contactPerson: string;

    @Column({ unique: true })
    phoneNumber: string

    @Column()
    commercialRegistration: string;

    @OneToMany(() => Site, site => site.company)
    sites: Site[]
}
