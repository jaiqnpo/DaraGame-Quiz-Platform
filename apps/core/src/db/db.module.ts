import { Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/node-postgres';
import { ConfigService } from "@nestjs/config";
import { Pool } from "pg";
import * as schema from 'drizzle/schema';
import { DRIZZLE } from "./db-connection";

@Module({
    providers: [
        {
            provide: DRIZZLE,
            useFactory: (configService: ConfigService) => {
                const pool = new Pool({
                    connectionString: configService.getOrThrow('DATABASE_URL'),
                    ssl: false
                });

                return drizzle(pool, {
                    schema
                });
            },
            inject: [ConfigService],
        }
    ],
    exports: [DRIZZLE],
})
export class DbModule {
}
