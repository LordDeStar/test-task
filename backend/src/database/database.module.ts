import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                host: configService.getOrThrow("POSTGRES_HOST"),
                port: configService.get("POSTGRES_PORT"),
                database: configService.get("POSTGRES_DB"),
                username: configService.get("POSTGRES_USER"),
                password: configService.get("POSTGRES_PASSWORD"),
                autoLoadEntities: true,
                synchronize: configService.getOrThrow("POSTGRES_SYNC")
            }),
            inject: [ConfigService]
        })
    ]
})
export class DatabaseModule { }
