import ms, { StringValue } from 'ms';
import { EnvService } from './env.service.js';
import { UtilsService } from '@utils/utils.service.js';
import { InvalidTokenError, PublicProtocol } from 'paseto';
import { ERROR_MESSAGES as EM } from '@common/error-message.js';
import { SignTokenDto, ClaimsTokenDto } from './dto/token.dto.js';
import { Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import {
  SignFactory,
  VerifyFactory,
  ImportPublicKeyFactory,
  ImportSecretKeyFactory,
} from 'paseto/v4/public';



@Injectable()
export class TokenService {
  private readonly v4 = new PublicProtocol(
    SignFactory,
    VerifyFactory,
    ImportPublicKeyFactory,
    ImportSecretKeyFactory,
  );
  constructor(
    private readonly envService: EnvService,
    private readonly utilsService: UtilsService
  ) { }

  //*==== Import secret and public key =====================================
  private readonly import = {
    secretKey: (key: string) => this.v4.ImportSecretKey(`k4.secret.${key}`),
    publicLey: (key: string) => this.v4.ImportPublicKey(`k4.public.${key} `)
  }

  //*==== Access token sign and verify =====================================
  readonly accessToken = {
    //*==== Sign token =====================================
    sign: async (payload: SignTokenDto) => {
      const secretKey = this.envService.getEnv('ACCESS_TOKEN_SECRET_KEY');
      const cryptoKey = await this.import.secretKey(secretKey)
      const expiresIn = ms(this.envService.getEnv('ACCESS_TOKEN_EXPIRES_IN') as StringValue);
      try {
        const token = await this.v4.Sign(
          cryptoKey,
          { ...payload, aud: "access" },
          { expiresIn });
        return token.slice(10);
      } catch (error) {
        throw new InternalServerErrorException(EM.GENERAL.INTERNAL_ERROR)
      }
    },

    //*==== Verify token =====================================
    verify: async (token: string) => {
      const publicKey = this.envService.getEnv('ACCESS_TOKEN_PUBLIC_KEY');
      const cryptoKey = await this.import.publicLey(publicKey)
      try {
        const { claims } = await this.v4
          .Verify(cryptoKey, `v4.public.${token} `);
        return this.utilsService.shapeObject(ClaimsTokenDto, claims)
      } catch (error) {
        if (error instanceof InvalidTokenError) {
          throw new UnauthorizedException(EM.AUTH.INVALID_TOKEN)
        } else {
          throw new InternalServerErrorException(EM.GENERAL.INTERNAL_ERROR)
        }
      }
    }
  }

  //*==== Refresh token sign and verify =====================================
  readonly refreshToken = {
    //*==== Sign token =====================================
    sign: async (payload: SignTokenDto) => {
      const secretKey = this.envService.getEnv('REFRESH_TOKEN_SECRET_KEY',);
      const cryptoKey = await this.import.secretKey(secretKey)
      const expiresIn = ms(this.envService.getEnv('REFRESH_TOKEN_EXPIRE_IN') as StringValue) / 1000
      try {
        const token = await this.v4
          .Sign(cryptoKey, { ...payload, aud: "refresh" }, { expiresIn });
        return token.slice(10);
      } catch (error) {
        throw new InternalServerErrorException(EM.GENERAL.INTERNAL_ERROR)
      }
    },

    //*==== Verify token =====================================
    verify: async (token: string) => {
      const publicKey = this.envService.getEnv('REFRESH_TOKEN_PUBLIC_KEY');
      const cryptoKey = await this.import.publicLey(publicKey);
      try {
        const { claims } = await this.v4
          .Verify(cryptoKey, `v4.public.${token} `, { audience: "refresh" });
        return this.utilsService.shapeObject(ClaimsTokenDto, claims)
      } catch (error) {
        if (error instanceof InvalidTokenError) {
          throw new UnauthorizedException(EM.AUTH.INVALID_TOKEN)
        } else {
          throw new InternalServerErrorException(EM.GENERAL.INTERNAL_ERROR)
        }
      }
    }
  }
}
