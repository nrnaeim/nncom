import { log, time } from 'console';
import ms, { StringValue } from 'ms';
import { Injectable } from '@nestjs/common';
import { EnvService } from './env.service.js';
import { PublicProtocol, TokenResult } from 'paseto';
import {
  SignFactory,
  VerifyFactory,
  ImportPublicKeyFactory,
  ImportSecretKeyFactory,
} from 'paseto/v4/public';
import { TokenPayload } from '../modules/user/user.dto.js';


@Injectable()
export class TokenService {
  private readonly v4 = new PublicProtocol(
    SignFactory,
    VerifyFactory,
    ImportPublicKeyFactory,
    ImportSecretKeyFactory,
  );
  constructor(private readonly envService: EnvService) { }
  //*==== Import secret key =====================================
  private importSecretKey(key: string) {
    return this.v4.ImportSecretKey(`k4.secret.${key}`,)
  }
  //*==== Import public key =====================================
  private importPublicKey(key: string) {
    return this.v4.ImportPublicKey(`k4.public.${key}`,)
  }

  //*==== Sign access token =====================================
  async signAccessToken(payload: TokenPayload) {
    const secretKey = this.envService.getEnv('ACCESS_TOKEN_SECRET_KEY');
    const cryptoKey = await this.importSecretKey(secretKey)
    const expiresIn = ms(this.envService.getEnv('ACCESS_TOKEN_EXPIRES_IN') as StringValue);
    const token = await this.v4.Sign(
      cryptoKey,
      { ...payload, aud: "access" },
      { expiresIn });
    return token.slice(10);
  }

  //*==== Verify access token =====================================
  async verifyAccessToken(token: string) {
    const publicKey = this.envService.getEnv('ACCESS_TOKEN_PUBLIC_KEY');
    const cryptoKey = await this.importPublicKey(publicKey)
    const { claims } = await this.v4
      .Verify<TokenResult<TokenPayload>>(cryptoKey, `v4.public.${token}`);
    return claims
  }

  //*==== Sign refresh token =====================================
  async signRefreshToken(payload: TokenPayload) {
    const secretKey = this.envService.getEnv('REFRESH_TOKEN_SECRET_KEY',);
    const cryptoKey = await this.importSecretKey(secretKey)
    const expiresIn = ms(this.envService.getEnv('REFRESH_TOKEN_EXPIRE_IN') as StringValue) / 1000
    const token = await this.v4
      .Sign(cryptoKey, { ...payload, aud: "refresh" }, { expiresIn });
    return token.slice(10);
  }

  //*==== Verify refresh token =====================================
  async verifyRefreshToken(token: string) {
    const publicKey = this.envService.getEnv('REFRESH_TOKEN_PUBLIC_KEY');
    const cryptoKey = await this.importPublicKey(publicKey);
    const { claims: payload } = await this.v4
      .Verify(cryptoKey, `v4.public.${token}`, { audience: "refresh" });
    return payload
  }
}
