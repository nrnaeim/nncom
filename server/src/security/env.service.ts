import { EnvVariables } from '@config/config.js';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EnvService {
  constructor(private readonly config: ConfigService) { }

  getEnv<K extends keyof EnvVariables>(key: K) {
    return this.config.getOrThrow(key);
  }
}
