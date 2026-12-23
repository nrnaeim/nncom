import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import type { Request, Response } from "express"
import { log } from 'console';
import ms, { StringValue } from "ms"
import { AuthService } from './auth.service.js';
import { EnvService } from '@security/env.service.js';
import { LoginDto } from './auth.dto.js';




@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly envService: EnvService
  ) { }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto, @Res({ passthrough: true }) res: Response) {
    const token = await this.authService.login(loginDto)
    const maxAge = ms(this.envService.getEnv("REFRESH_TOKEN_EXPIRE_IN") as StringValue)
    res.cookie("rft", token, {
      path: "/",
      maxAge: maxAge,
      httpOnly: true,
      secure: this.envService.getEnv("NODE_ENV") === "production",
      sameSite: "lax",
      signed: true
    })
    return { message: "Login successful" }
  }

  @Post("token")
  @HttpCode(HttpStatus.OK)
  async accessToken(@Req() req: Request) {
    const token = req.signedCookies["rft"]
    log(token)

  }


  @Post("token/refresh")
  async refreshToken() { }

}
