import { BaseEntity } from "src/common/base.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ValetStatus } from "../enums/valet-status.enum";
import { Valet } from "./valet.entity";

@Entity()
export class ValetNote extends BaseEntity {

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    note: string

    @Column({ enum: ValetStatus })
    valetStatus: ValetStatus

    @ManyToOne(() => Valet, valet => valet.notes)
    valet: Valet

    @Column()
    valetId: string
}