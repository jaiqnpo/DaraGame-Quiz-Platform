import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from "class-validator";

export class CreateUserReq {
    @ApiProperty() @IsNotEmpty() @IsString() @IsPhoneNumber() phone: string;
    @ApiProperty() @IsOptional() @IsString() firstname?: string;
    @ApiProperty() @IsOptional() @IsString() lastname?: string;
    @ApiProperty() @IsOptional() @IsString() patronymic?: string;
    @ApiProperty() @IsOptional() @IsEmail() email?: string;
    @ApiProperty() @IsOptional() @IsString() school?: string;
    @ApiProperty() @IsOptional() @IsString() daraId?: string;
    @ApiProperty() @IsOptional() @IsString() passcode?: string;
    @ApiProperty() @IsOptional() @IsString() thinkingStyle?: string;
}
