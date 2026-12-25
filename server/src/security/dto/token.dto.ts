import { Role } from '@modules/user/user.dto.js';
import { PickType } from '@nestjs/mapped-types';
import { Expose } from "class-transformer";


export class SignTokenDto {
    @Expose()
    id: string

    @Expose()
    name: string;

    @Expose()
    email: string;

    @Expose()
    phone: string;

    @Expose()
    role: Role;
}

export class ClaimsTokenDto extends PickType(
    SignTokenDto, ["id", "name", "email", "phone", "role"]
) {
    @Expose()
    exp: Date;
}