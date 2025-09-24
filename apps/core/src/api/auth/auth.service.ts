import { ConflictException, Inject, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import * as schema from "../../../drizzle/schema";
import { DRIZZLE } from "../../db/db-connection";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { SignInReq } from "./operation/sign-in-req";
import { SignUpReq } from "./operation/sign-up-req";
import { and, desc, eq, gt, isNull, or } from "drizzle-orm";
import { generateOtp } from "../../utils/gen-otp";
import { SendOtpCodeReq } from "./operation/send-otp-code-req";
import { UsersService } from "../users/users.service";
import { ConfigService } from "@nestjs/config";
import axios from "axios";
import { v7 as uuidv7 } from 'uuid';
import { AuthUserModel } from "./model/auth-user-model";


@Injectable()
export class AuthService {
    private readonly u = schema.dg_users;
    private readonly tg_u = schema.tg_users;
    private readonly otp = schema.dg_otps;
    private readonly ss = schema.dg_sessions;

    constructor(
        @Inject(DRIZZLE) private readonly db: NodePgDatabase<typeof schema>,
        private readonly usersService: UsersService,
        private readonly configService: ConfigService
    ) {
    }

    async sendOtpCode(req: SendOtpCodeReq) {
        const {phone} = req;
        const otp = await this.saveOtp(phone)
        const tgUser = await this.usersService.findTgUserByPhone(phone);
        if (!tgUser) {
            throw new Error("Telegram user not found")
        }

        const tgBotApiKey = this.configService.getOrThrow('BOT_API_KEY')

        const url = `https://api.telegram.org/bot${tgBotApiKey}/sendMessage`;

        await axios.post(url, {
            chat_id: tgUser.telegram_chat_id_,
            text: `Ваш код подтверждения: ${otp.code_}`,
        });
    }

    async signIn(req: SignInReq) {
        const {otp, phone} = req
        const lastActiveOtp = await this.findLastActiveOtpByPhone(phone);
        if (!lastActiveOtp?.code_ || lastActiveOtp.code_ !== otp) {
            throw new UnauthorizedException("Not correct or not found")
        }
        const user = await this.usersService.findByPhone(phone);
        if (!user) {
            throw new NotFoundException("User not found")
        }
        await this.db.update(this.otp).set({
            success_date_: new Date().toISOString(),
            user_id_: user.id_,
        }).where(eq(this.otp.id_, lastActiveOtp.id_));

        const session_id = uuidv7();
        const session = await this.db.insert(this.ss).values({
            session_id_: session_id,
            user_id_: user.id_,
            phone_: phone,
            create_date_: new Date().toISOString(),
        }).returning();

        return {
            user,
            session: session[0]
        }
    }

    async signUp(req: SignUpReq) {
        const existing = await this.db.select().from(this.tg_u)
            .where(eq(this.tg_u.telegram_user_id_, req.telegramUserId))
            .limit(1);

        if (existing.length > 0) {
            throw new ConflictException('User already registered');
        }

        const existingUser = await this.usersService.findByPhone(req.phone);

        if (!existingUser) {
            const result = await this.db.insert(this.u).values({
                phone_: req.phone,
                enabled_: true,
                firstname_: req.firstname,
                lastname_: req.firstname,
            }).returning();
        }

        const tgUserResult = await this.db.insert(this.tg_u).values({
            phone_: req.phone,
            telegram_user_id_: req.telegramUserId,
            telegram_chat_id_: req.telegramChatId,
            telegram_username_: req.telegramUsername,
            telegram_language_code_: req.telegramLanguageCode,
            lastname_: req.lastname,
            firstname_: req.firstname,
            is_bot_: req.isBot,
        }).returning();

        return tgUserResult[0];
    }

    async saveOtp(phone: string, authenticator = 'TELEGRAM') {
        const code = generateOtp();
        const expireDate = new Date(Date.now() + 2 * 60 * 1000);

        const result = await this.db.insert(this.otp).values({
            phone_: phone,
            authenticator_: authenticator,
            code_: code,
            expire_date_: expireDate.toISOString()
        }).returning();

        return result[0];
    }

    async findLastActiveOtpByPhone(phone: string) {
        const result = await this.db
            .select()
            .from(this.otp)
            .where(
                and(
                    eq(this.otp.phone_, phone),
                    eq(this.otp.removed_, false),
                    gt(this.otp.expire_date_, new Date().toISOString())
                )
            )
            .orderBy(desc(this.otp.create_date_))
            .limit(1);

        return result.length > 0 ? result[0] : null;
    }

    async getUserInfoByToken(sessionId: string): Promise<AuthUserModel> {
        const session = await this.findActiveSessionById(sessionId);
        if (!session) {
            throw new UnauthorizedException("Session not found or expired")
        }
        const phone = session.phone_!;
        const user = await this.usersService.findByPhone(phone);
        if (!user) {
            throw new NotFoundException("User not found");
        }
        return {
            id: user.id_,
            firstname: user.firstname_,
            lastname: user.lastname_,
            patronymic: user.patronymic_,
            phone: user.phone_,
        }
    }

    async findActiveSessionById(sessionId: string) {
        const result = await this.db.select().from(this.ss).where(
            and(
                eq(this.ss.session_id_, sessionId),
                eq(this.ss.removed_, false),
                or(
                    isNull(this.ss.expire_date_),
                    gt(this.ss.expire_date_, new Date().toISOString())
                )
            )).limit(1);
        return result.length > 0 ? result[0] : null;
    }
}
