import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './api/users/users.module';
import { DbModule } from './db/db.module';
import { AuthModule } from './api/auth/auth.module';
import configuration from "../config/configuration";
import * as Joi from 'joi';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [configuration],
            validationSchema: Joi.object({
                PORT: Joi.number().port().required(),
                DATABASE_HOST: Joi.string().hostname().required(),
                DATABASE_PORT: Joi.number().port().required(),
                DATABASE_NAME: Joi.string().required(),
                DATABASE_USER: Joi.string().required(),
                DATABASE_PASSWORD: Joi.string().required(),
                BOT_API_KEY: Joi.string().required(),
            }),
        }),
        UsersModule,
        DbModule,
        AuthModule
    ],
    controllers: [],
    providers: [],
})
export class AppModule {
}
