import { log, time } from 'console';
import { PublicProtocol } from 'paseto';
import { EnvService } from './env.service.js';
import { Injectable } from '@nestjs/common';
import {
  SignFactory,
  VerifyFactory,
  ImportPublicKeyFactory,
  ImportSecretKeyFactory,
} from 'paseto/v4/public';
import ms, { StringValue } from 'ms';

type Role = 'super' | 'admin' | 'user';
type Audience = 'access' | 'refresh';

type Payload = {
  sub: string;
  role: Role;
  aud?: Audience;
};

type Claims = Payload & {
  iat: string;
  exp: string;
};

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
  importSecretKey(key: string) {
    return this.v4.ImportSecretKey(`k4.secret.${key}`,)
  }
  //*==== Import public key =====================================
  importPublicKey(key: string) {
    return this.v4.ImportPublicKey(`k4.public.${key}`,)
  }

  //*==== Sign access token =====================================
  async signAccessToken(payload: Payload) {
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
    const { claims: payload } = await this.v4
      .Verify(cryptoKey, `v4.public.${token}`);
    return payload as Claims;
  }

  //*==== Sign refresh token =====================================
  async signRefreshToken(payload: Payload) {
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
      .Verify(cryptoKey, `v4.public.${token}`);
    return payload as Claims;
  }
}
