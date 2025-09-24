import { IsBoolean, IsNotEmpty, IsNumber, IsPhoneNumber, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class SignUpReq {
    @ApiProperty() @IsNotEmpty() @IsString() @IsPhoneNumber() phone: string;
    @ApiProperty() @IsNotEmpty() @IsNumber() telegramUserId: number;
    @ApiProperty() @IsNotEmpty() @IsNumber() telegramChatId: number;
    @ApiProperty() @IsNotEmpty() telegramUsername: string;
    @ApiProperty() @IsNotEmpty() telegramLanguageCode: string;
    @ApiProperty() @IsNotEmpty() lastname: string;
    @ApiProperty() @IsNotEmpty() firstname: string;
    @ApiProperty() @IsNotEmpty() @IsBoolean() isBot: boolean;
}