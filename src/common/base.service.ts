import {
    DeepPartial,
    FindManyOptions,
    FindOneOptions,
    Repository
} from 'typeorm';
// Importing QueryDeepPartialEntity from the specific path as provided in your input
import { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity';
import { IEntity } from './interfaces/entity.interface';

export abstract class BaseService<T extends IEntity> {
    constructor(protected readonly repository: Repository<T>) { }

    async create(payload: DeepPartial<T>): Promise<T> {
        const entity = this.repository.create(payload);
        return this.repository.save(entity);
    }

    async findAll(options?: FindManyOptions<T>): Promise<T[]> {
        return this.repository.find(options);
    }

    async findOne(options: FindOneOptions<T>): Promise<T | null> {
        return this.repository.findOne(options);
    }

    async update(payload: DeepPartial<T>): Promise<T> {

        await this.repository.update(
            payload.id,
            payload as QueryDeepPartialEntity<T>
        );

        const updatedEntity = await this.repository.findOne({ where: { id: payload.id } } as FindOneOptions<T>);

        if (!updatedEntity) {
            throw new Error(`Entity with id ${payload.id} not found.`);
        }

        return updatedEntity;
    }

    async remove(id: number | string) {
        return this.repository.delete(id);
    }
}