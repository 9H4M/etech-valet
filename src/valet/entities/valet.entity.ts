import { BaseEntity } from "src/common/base.entity";
import { Gate } from "src/gate/entities/gate.entity";
import { CustomerType } from "src/pricings/enums/customer-type.enum";
import { User } from "src/users/entities/user.entity";
import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { PaymentType } from "../enums/payment-type.enum";
import { ValetStatus } from "../enums/valet-status.enum";
import { PlateType } from "../enums/plate-type.enum";
import { ValetImage } from "./image-valet.entity";
import { ValetNote } from "./note-valet.entity";
import { ValetReceiptLine } from "./receipt-line.entity";
import { SiteService } from "src/site-service/entities/site-service.entity";

@Entity()
export class Valet extends BaseEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string

    // car
    @Column({ enum: PlateType })
    plateType: PlateType;
    @Column()
    plateNumber: string;
    @Column({ nullable: true })
    parkingSpot: string

    // customer
    @Column({ type: "enum", enum: CustomerType })
    customerType: CustomerType;
    @Column({ nullable: true })
    cardNumber?: number;
    @Column({ nullable: true })
    customerMobileNumber?: string;

    @ManyToMany(() => SiteService, siteService => siteService.valets)
    @JoinTable()
    services: SiteService[]

    // users
    @Column({ nullable: true })
    receivedById: number;
    @ManyToOne(() => User)
    receivedBy: User;

    @Column({ nullable: true })
    parkedById?: number;
    @ManyToOne(() => User)
    parkedBy: User;

    @Column({ nullable: true })
    recalledById?: number;
    @ManyToOne(() => User)
    recalledBy: User;

    @Column({ nullable: true })
    deliveredById: number;
    @ManyToOne(() => User)
    deliveredBy: User;

    // Payment
    @Column({ type: "enum", enum: PaymentType, nullable: true })
    paymentType: PaymentType;

    get totalAmount(): number {
        return this.receipt?.reduce((sum, line) => sum + line.value, 0) ?? 0;
    }

    @OneToMany(() => ValetReceiptLine, line => line.valet)
    receipt: ValetReceiptLine[]

    @OneToMany(() => ValetNote, note => note.valet)
    notes: ValetNote[]
    // Extra Fields
    @Column({ type: "enum", enum: ValetStatus })
    status: ValetStatus;

    @OneToMany(() => ValetImage, image => image.valet, { cascade: true })
    images: ValetImage[];

    // gates
    @Column()
    entryGateId: number;
    @ManyToOne(() => Gate)
    entryGate: Gate;

    @Column({ nullable: true })
    exitGateId: number;
    @ManyToOne(() => Gate)
    exitGate: Gate;

    // dates
    @CreateDateColumn()
    createdAt: Date
    @Column({ nullable: true })
    pickedUpAt: Date
    @Column({ nullable: true })
    parkedAt: Date
    @Column({ nullable: true })
    recalledAt: Date
    @Column({ nullable: true })
    deliveredAt: Date
}