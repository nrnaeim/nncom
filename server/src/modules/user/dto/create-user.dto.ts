import { IsEmail, IsEnum, IsPhoneNumber, IsString, Max, Min } from "class-validator"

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
    email: string

    @IsPhoneNumber("BD")
    phone: string

    @IsEnum(Role)
    role: Role
}
