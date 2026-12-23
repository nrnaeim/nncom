import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { Observable } from "rxjs";
import { Request } from "express";
import { TokenService } from "@security/token.service.js";


export class AuthGuard implements CanActivate {
    constructor(private readonly tokenService: TokenService) { }

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request: Request = context.switchToHttp().getRequest()
        const authHeader = request.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer")) {
            throw new UnauthorizedException("Token not provided")
        }

        const token = authHeader.split(" ")[1]
        const payload = this.tokenService.verifyAccessToken(token)




        return true
    }
}