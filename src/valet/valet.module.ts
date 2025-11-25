import { Module } from '@nestjs/common';
import { ValetService } from './valet.service';
import { ValetController } from './valet.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Valet } from './entities/valet.entity';
import { PricingsModule } from 'src/pricings/pricings.module';
import { ValetReceiptLine } from './entities/receipt-line.entity';
import { ValetNote } from './entities/note-valet.entity';
import { ValetImage } from './entities/image-valet.entity';
import { Gate } from 'src/gate/entities/gate.entity';
import { SiteService } from 'src/site-service/entities/site-service.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Valet, ValetImage, ValetReceiptLine, ValetNote, Gate, SiteService]), PricingsModule],
  controllers: [ValetController],
  providers: [ValetService],
})
export class ValetModule { }
