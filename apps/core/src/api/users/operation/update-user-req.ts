import { PartialType } from '@nestjs/mapped-types';
import { CreateUserReq } from './create-user-req';

export class UpdateUserReq extends PartialType(CreateUserReq) {}
