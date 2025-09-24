import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE } from "../../db/db-connection";
import { NodePgDatabase } from "drizzle-orm/node-postgres";
import * as schema from 'drizzle/schema'
import { and, eq } from "drizzle-orm";
import { UpdateUserReq } from "./operation/update-user-req";
import { CreateUserReq } from "./operation/create-user-req";

@Injectable()
export class UsersService {
    private readonly u = schema.dg_users;
    private readonly tg_u = schema.tg_users;

    constructor(
        @Inject(DRIZZLE) private readonly db: NodePgDatabase<typeof schema>
    ) {
    }


    async create(req: CreateUserReq) {
        const result = await this.db.insert(this.u).values({
            phone_: req.phone,
            firstname_: req.firstname ?? null,
            lastname_: req.lastname ?? null,
            patronymic_: req.patronymic ?? null,
            email_: req.email ?? null,
            school_: req.school ?? null,
            dara_id_: req.daraId ?? null,
            passcode_: req.passcode ?? null,
            thinking_style_: req.thinkingStyle ?? null
        }).returning();
        const userId = result[0].id_
        return userId
    }

    findAll() {
        return this.db.query.dg_users.findMany({
            where: and(
                eq(this.u.removed_, false)
            )
        })
    }

    findById(id: string) {
        return this.db.query.dg_users.findFirst({
            where: and(
                eq(this.u.id_, id),
            )
        })
    }

    findByPhone(phone: string) {
        return this.db.query.dg_users.findFirst({
            where: and(
                eq(this.u.phone_, phone),
            )
        })
    }

    findTgUserByPhone(phone: string) {
        return this.db.query.tg_users.findFirst({
            where: and(
                eq(this.tg_u.phone_, phone),
            )
        })
    }

    update(id: number, req: UpdateUserReq) {
        return `This action updates a #${id} user`;
    }

    async remove(id: string) {
        await this.db.update(this.u).set({
            removed_: true
        }).where(
            eq(this.u.id_, id)
        )
    }
}
