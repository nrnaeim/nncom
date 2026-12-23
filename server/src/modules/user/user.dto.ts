import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { PartialType, PickType, OmitType } from "@nestjs/mapped-types"
import { ToLowerCase, Trim } from '@common/decorators.js';

export enum Role {
  Super = 'super',
  Admin = 'admin',
  User = 'user',
}

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  @MaxLength(128)
  name: string;

  @Trim()
  @IsEmail()
  @MinLength(4)
  @MaxLength(128)
  @ToLowerCase()
  email: string;

  @IsNotEmpty()
  @IsPhoneNumber('BD')
  phone: string;


  @IsString()
  @MinLength(8)
  @MaxLength(128)
  password: string;

  @IsEnum(Role)
  role: Role;
}


export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ["password"]))
{ }

export class UpdatePasswordDto extends PartialType(
  PickType(CreateUserDto, ["password"]))
{ }

export class TokenPayload extends PartialType(
  PickType(CreateUserDto, ["name", "email", "role"])
) {
  @IsString()
  sub: string
}



