import { Module } from '@nestjs/common';
import { EnvService } from './env.service.js';
import { TokenService } from './token.service.js';
import { PasswordService } from './password.service.js';


@Module({
    providers: [EnvService, TokenService, PasswordService],
    exports: [TokenService, EnvService, PasswordService]
})
export class SecurityModule { }
