import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { ToLowerCase, Trim } from '../../../common/decorators.js';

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
