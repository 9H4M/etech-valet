import { BaseEntity, Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Valet } from "./valet.entity";

@Entity()
export class ValetImage extends BaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    path: string;

    @ManyToOne(() => Valet, valet => valet.images)
    valet: Valet;

    @Column()
    valetId: string;
}