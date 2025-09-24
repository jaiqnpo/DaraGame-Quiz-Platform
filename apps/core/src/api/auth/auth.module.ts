import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { DbModule } from "../../db/db.module";
import { UsersService } from "../users/users.service";
import { ConfigService } from "@nestjs/config";

@Module({
    imports: [DbModule],
    controllers: [AuthController],
    providers: [AuthService, UsersService, ConfigService],
})
export class AuthModule {
}
