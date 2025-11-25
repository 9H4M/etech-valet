import { BaseEntity } from "src/common/base.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, Unique } from "typeorm";
import { Valet } from "./valet.entity";

@Entity()
@Unique(["valetId", "name"])
export class ValetReceiptLine extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    valetId: string;

    @ManyToOne(() => Valet, valet => valet.receipt, { onDelete: 'CASCADE' })
    valet: Valet;

    @Column()
    name: string

    @Column()
    value: number
}