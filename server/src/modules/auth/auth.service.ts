import { UserRepository } from '@modules/user/user.repository.js';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PasswordService } from '@security/password.service.js';
import { TokenService } from '@security/token.service.js';
import { log } from 'console';
import { LoginDto } from './auth.dto.js';



@Injectable()
export class AuthService {
    constructor(
        private readonly userRepo: UserRepository,
        private readonly tokenService: TokenService,
        private readonly passwordService: PasswordService
    ) { }

    //*==== Login user =====================================
    async login(loginDto: LoginDto) {
        const { email, phone, password } = loginDto
        const identifier = email ?? phone
        if (!identifier || !password) {
            throw new UnauthorizedException("Invaild credentials")
        }
        const user = await this.userRepo.findByUniqeWithPassword(identifier)
        if (!user) {
            throw new UnauthorizedException("Invaild credentials")
        }
        const isPasswordMatched = await this.passwordService.verify(user?.password, password)
        if (!isPasswordMatched) {
            throw new UnauthorizedException("Invaild credentials")
        }
        const { id: sub, name, role, } = user
        // return this.tokenService.signRefreshToken({ sub, name, email: email!, role: "user" })
    }

    //*==== Get access token =====================================
    getAccessToken() { }
}
