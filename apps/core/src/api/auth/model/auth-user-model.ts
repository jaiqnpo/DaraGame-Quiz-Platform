import { ApiProperty } from '@nestjs/swagger';

export class AuthUserModel {
  @ApiProperty() id: string;
  @ApiProperty() phone: string;
  @ApiProperty({ type: String, nullable: true }) firstname: string | null;
  @ApiProperty({ type: String, nullable: true }) lastname: string | null;
  @ApiProperty({ type: String, nullable: true }) patronymic: string | null;
}
