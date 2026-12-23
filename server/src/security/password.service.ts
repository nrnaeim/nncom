import argon2 from 'argon2';
import { Injectable } from "@nestjs/common";
import { EnvService } from './env.service.js';

@Injectable()
export class PasswordService {
    private readonly options: argon2.HashOptions = {
        type: argon2.argon2id,
        memoryCost: 19 * 1024,
        timeCost: 2,
        parallelism: 1,
        hashLength: 32
    }
    constructor(private readonly envService: EnvService) { }

    hash(password: string) {
        const secret = this.envService.getEnv("ARGON2_SECRET")
        return argon2.hash(password, {
            ...this.options,
            secret: Buffer.from(secret, "base64")
        })
    }

    verify(hash: string, password: string) {
        const secret = this.envService.getEnv("ARGON2_SECRET")
        return argon2.verify(hash, password, {
            secret: Buffer.from(secret, "base64")
        })
    }

}
