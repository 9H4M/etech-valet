import { BaseEntity as TypeOrmBaseEntity } from "typeorm";
import { IEntity } from "./interfaces/entity.interface";

export abstract class BaseEntity extends TypeOrmBaseEntity implements IEntity {
    abstract id: number | string
}