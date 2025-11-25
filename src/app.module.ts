import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/user.module';
import { DatabaseModule } from './database/database.module';
import { CompaniesModule } from './companies/companies.module';
import { SitesModule } from './sites/sites.module';
import { GateModule } from './gate/gate.module';
import { PricingsModule } from './pricings/pricings.module';
import { ValetModule } from './valet/valet.module';
import { ServicesModule } from './services/services.module';
import { SiteServiceModule } from './site-service/site-service.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: process.env.NODE_ENV === 'production'
        ? '.env.prod'
        : '.env.dev',
      ignoreEnvFile: false,
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST'),
        port: +configService.get('DB_PORT'),
        username: configService.get('DB_USERNAME'),
        password: configService.get('DB_PASSWORD'),
        database: configService.get('DB_NAME'),
        synchronize: true,
        autoLoadEntities: true,
        logging: true,
      }),
      inject: [ConfigService],
    }),

    UsersModule,
    DatabaseModule,
    AuthModule,
    CompaniesModule,
    SitesModule,
    GateModule,
    PricingsModule,
    ValetModule,
    ServicesModule,
    SiteServiceModule,
  ],
})
export class AppModule { }
