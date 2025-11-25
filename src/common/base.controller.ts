import { Delete, Get, NotFoundException, Param, Query, UseGuards, ValidationPipe } from "@nestjs/common";
import { BaseService } from "./base.service";
import { PaginationDto } from "./dtos/pagination.dto";
import { FindOptionsWhere } from "typeorm";
import { ApiBearerAuth } from "@nestjs/swagger";
import { BaseEntity } from "./base.entity";
import { JwtAuthGuard } from "src/auth/guards/jwt-auth.guard";

@ApiBearerAuth("JWT-auth")
@UseGuards(JwtAuthGuard)
export abstract class BaseController<T extends BaseEntity> {
    protected constructor(private readonly service: BaseService<T>) { }

    @Get()
    async findAll(@Query(new ValidationPipe({ transform: true })) paginationDto: PaginationDto) {
        return this.service.findAll(paginationDto);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        const entity = await this.service.findOne({
            where: { id } as FindOptionsWhere<T>
        });

        if (!entity) {
            throw new NotFoundException(`Entity with ID ${id} not found.`);
        }

        return entity;
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        const result = await this.service.remove(id);

        if (result.affected === 0) {
            // Throw 404 if no record was deleted
            throw new NotFoundException(`Entity with ID ${id} not found for deletion.`);
        }
    }
}