import { IsEmail, IsEnum, IsPhoneNumber, IsString, Max, Min } from "class-validator"
import { ToLowerCase, Trim } from "../../../common/decorators.js"

export enum Role {
    Super = "super",
    Admin = "admin",
    User = "user"
}

export class CreateUserDto {
    @IsString()
    @Min(2)
    @Max(128)
    name: string

    @IsEmail()
    @Min(2)
    @Max(128)
    @Trim()
    @ToLowerCase()
    email: string

    @IsPhoneNumber("BD")
    phone: string

    @IsString()
    @Min(8)
    @Max(128)
    password: string

    @IsEnum(Role)
    role: Role
}
