import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { EnvVariables } from "../config/config.js";

@Injectable()
export class EnvServices {
    constructor(private readonly config: ConfigService) { }

    getEnv<K extends keyof EnvVariables>(key: K) {
        return this.config.getOrThrow(key)
    }
}