import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";

export class SendOtpCodeReq {
    @ApiProperty() @IsNotEmpty() @IsString() @IsPhoneNumber() phone: string;
}