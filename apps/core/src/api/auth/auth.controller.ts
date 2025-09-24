import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInReq } from './operation/sign-in-req';
import { SignUpReq } from './operation/sign-up-req';
import { SendOtpCodeReq } from './operation/send-otp-code-req';
import type { Request, Response } from 'express';
import { ApiOkResponse } from '@nestjs/swagger';
import { AuthUserModel } from './model/auth-user-model';

@Controller('/api/auth')
export class AuthController {
  private COOKIE_SESSION_ID = 'session_id';

  constructor(private readonly authService: AuthService) {}

  @Post('/send-otp')
  async sendOtpCode(@Body() req: SendOtpCodeReq) {
    return await this.authService.sendOtpCode(req);
  }

  @Post('/sign-in')
  async signIn(
    @Body() req: SignInReq,
    @Res({ passthrough: true }) res: Response,
  ): Promise<AuthUserModel> {
    const { user, session } = await this.authService.signIn(req);
    const sessionId = session.session_id_;
    res.cookie(this.COOKIE_SESSION_ID, sessionId, {
      httpOnly: true, // not accessible from JS
      secure: false, // only https (set false for local dev)
      sameSite: 'strict', // CSRF protection
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    return {
      id: user.id_,
      phone: user.phone_,
      firstname: user.firstname_,
      lastname: user.lastname_,
      patronymic: user.passcode_,
    };
  }

  @Post('/sign-up')
  async signUp(@Body() req: SignUpReq) {
    return await this.authService.signUp(req);
  }

  @Post('/sign-out')
  signOut(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(this.COOKIE_SESSION_ID);
  }

  @ApiOkResponse({ type: AuthUserModel })
  @Get('/my-user-info')
  async getMyUserInfo(@Req() req: Request): Promise<AuthUserModel> {
    const sessionId = req.cookies[this.COOKIE_SESSION_ID] as string;
    if (!sessionId) {
      throw new UnauthorizedException('Session id not found');
    }
    return await this.authService.getUserInfoByToken(sessionId);
  }
}
