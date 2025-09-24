import { IsNotEmpty, IsPhoneNumber, IsString } from 'class-validator';
import { ApiProperty } from "@nestjs/swagger";

export class SignInReq {
    @ApiProperty() @IsNotEmpty() @IsString() @IsPhoneNumber() phone: string;
    @ApiProperty() @IsNotEmpty() @IsString() otp: string;
}