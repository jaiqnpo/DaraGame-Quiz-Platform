import { BadRequestException, Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { validate as isUuid } from 'uuid';
import { UpdateUserReq } from "./operation/update-user-req";
import { CreateUserReq } from "./operation/create-user-req";

@Controller('/api/users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {
    }

    @Post()
    async create(@Body() req: CreateUserReq) {
        const existing = await this.usersService.findByPhone(req.phone);
        if (existing) {
            throw new BadRequestException("User with this number exists.")
        }
        return await this.usersService.create(req);
    }

    @Get()
    findAll() {
        return this.usersService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        if (!isUuid(id)) {
            throw new BadRequestException('Invalid UUID');
        }
        return this.usersService.findById(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() req: UpdateUserReq) {
        return this.usersService.update(+id, req);
    }

    @Delete(':id')
    async remove(@Param('id') id: string) {
        await this.usersService.remove(id);
    }
}
