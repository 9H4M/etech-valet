import { IEntity } from "src/common/interfaces/entity.interface";
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('companies')
export class Company implements IEntity {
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
}
