import { log, time } from "console";
import { PublicProtocol } from "paseto"
import { EnvServices } from "./env.services.js";
import { Injectable, OnModuleInit } from "@nestjs/common";
import {
    SignFactory,
    VerifyFactory,
    ImportPublicKeyFactory,
    ImportSecretKeyFactory,
    SecretKey,
    PublicKey
} from "paseto/v4/public"


type Role = "super" | "admin" | "user"
type Audience = "access" | "refresh"

type Payload = {
    sub: string
    role: Role
    aud: Audience
}

type Claims = Payload & {
    iat: string
    exp: string
}


@Injectable()
export class TokenService implements OnModuleInit {

    private readonly v4 = new PublicProtocol(
        SignFactory,
        VerifyFactory,
        ImportPublicKeyFactory,
        ImportSecretKeyFactory
    )

    private accessTokenExpiresIn: number
    private accessTokenSecretKey: SecretKey
    private accessTokenPublicKey: PublicKey

    private refreshTokenExpiresIn: number
    private refreshTokenSecretKey: SecretKey
    private refreshTokenPublicKey: PublicKey

    constructor(private readonly envServices: EnvServices) { }

    async onModuleInit() {
        //*==== Access token related configuration =====================================
        const accessTokenSecretKey = this.envServices.getEnv("PASETO_ACCESS_TOKEN_SECRET_KEY")
        this.accessTokenSecretKey = await this.v4.ImportSecretKey(`k4.secret.${accessTokenSecretKey}`)
        const accessTokenPublicKey = this.envServices.getEnv("PASETO_ACCESS_TOKEN_PUBLIC_KEY")
        this.accessTokenPublicKey = await this.v4.ImportPublicKey(`k4.public.${accessTokenPublicKey}`)
        this.accessTokenExpiresIn = this.envServices.getEnv("ACCESS_TOKEN_EXPIRES_IN")


        //*==== Refresh token related configuration =====================================
        const refreshTokenSecretKey = this.envServices.getEnv("PASETO_REFRESH_TOKEN_SECRET_KEY")
        this.refreshTokenSecretKey = await this.v4.ImportSecretKey(`k4.secret.${refreshTokenSecretKey}`)
        const refreshTokenPublicKey = this.envServices.getEnv("PASETO_REFRESH_TOKEN_PUBLIC_KEY")
        this.refreshTokenPublicKey = await this.v4.ImportPublicKey(`k4.public.${refreshTokenPublicKey}`)
        this.refreshTokenExpiresIn = this.envServices.getEnv("REFRESH_TOKEN_EXPIRE_IN")
    }

    //*==== Sign access token =====================================
    async signToken(payload: Payload) {
        const { aud } = payload

        const { secretKey, expiresIn } = aud === "access" ?
            {
                secretKey: this.accessTokenSecretKey,
                expiresIn: this.accessTokenExpiresIn
            } :
            {
                secretKey: this.refreshTokenSecretKey,
                expiresIn: this.refreshTokenExpiresIn
            }

        const token = await this.v4.Sign(secretKey, payload, { expiresIn })

        return token.slice(10)
    }

    //*==== Verify access token =====================================
    async verifyAccessToken(token: string) {
        const { claims: payload } = await this.v4
            .Verify(this.accessTokenPublicKey, `v4.public.${token}`)

        return payload as Claims
    }

    //*==== Verify refresh token =====================================
    async verifyRefreshToken(token: string) {
        const { claims: payload } = await this.v4
            .Verify(this.accessTokenPublicKey, `v4.public.${token}`)

        return payload as Claims
    }

}
