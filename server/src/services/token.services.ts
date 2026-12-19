import { log } from "console";
import { PublicProtocol } from "paseto"
import { ConfigService } from "@nestjs/config";
import { Injectable, OnModuleInit } from "@nestjs/common";
import { SignFactory, VerifyFactory, ImportPublicKeyFactory, ImportSecretKeyFactory, SecretKey, PublicKey, } from "paseto/v4/public"

@Injectable()
export class TokenService implements OnModuleInit {
    private readonly v4 = new PublicProtocol(SignFactory, VerifyFactory, ImportPublicKeyFactory, ImportSecretKeyFactory)
    private secretKey: SecretKey
    private publicKey: PublicKey

    constructor(private readonly config: ConfigService) { }

    async onModuleInit() {
        const sk = this.config.getOrThrow<string>("PASETO_SECRET_KEY")
        this.secretKey = await this.v4.ImportSecretKey(`k4.secret.${sk}`)

        const pk = this.config.getOrThrow<string>("PASETO_PUBLIC_KEY")
        this.publicKey = await this.v4.ImportPublicKey(`k4.public.${pk}`)

        log("tokeN_expireS_IN".toUpperCase())


        const token = await this.v4.Sign(this.secretKey, { name: "naeim" }, { expiresIn: 15 * 60 })
        log(token)
        const { claims: payload } = await this.v4.Verify(this.publicKey, `${token}`)
        log(payload)
    }

    //*==== Sign token =====================================
    async sign(payload: unknown) {
        const token = await this.v4.Sign(this.secretKey, { name: "naeim" }, { expiresIn: 120 })
        return token.slice(10)
    }


    //*==== Verify token =====================================
    async verify(token: string) {
        const { claims: payload } = await this.v4.Verify(this.publicKey, `v4.public.${token}`)
        return payload
    }

}


class TokenPayload {

}