import { Module } from '@nestjs/common';
import { TokenService } from './token.service.js';
import { EnvService } from './env.service.js';

@Module({
    providers: [EnvService, TokenService],
    exports: [TokenService, EnvService]
})
export class SecurityModule { }
