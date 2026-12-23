import { Module } from '@nestjs/common';
import { TokenService } from './token.service.js';
import { EnvService } from './env.service.js';
import { PasswordService } from './password.service.js';

@Module({
    providers: [EnvService, TokenService, PasswordService],
    exports: [TokenService, EnvService, PasswordService]
})
export class SecurityModule { }
