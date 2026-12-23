import { CreateUserDto } from '../user/user.dto.js';
import { PartialType, IntersectionType, PickType } from '@nestjs/mapped-types';


export class LoginDto extends IntersectionType(
    PartialType(PickType(CreateUserDto, ["phone", "email"] as const)),
    PickType(CreateUserDto, ["password"] as const)
) { }

