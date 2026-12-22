import { log } from 'console';
import { db } from '../../prisma/db.js';
import { Injectable } from '@nestjs/common';
import { CreateUserDto, UpdatePasswordDto } from './user.dto.js';
import { UpdateBrandDto } from '../brand/dto/update-brand.dto.js';
import { or } from '@prisma/orm-family-sql/orm-client';

@Injectable()
export class UserRepository {
  private userTable = db.orm.public.User;
  //*==== Find by uinque with password =====================================
  findByUniqeWithPassword(identifire: string) {
    return this.userTable
      .where(
        (user) => or(
          user.email.eq(identifire),
          user.phone.eq(identifire),
          user.id.eq(identifire))
      )
      .first()
  }
  //*==== Find by uinque without password =====================================
  findByUniqeWithOutPassword(identifire: string) {
    return this.userTable
      .select('id', 'name', 'phone', 'email', 'role', "isVerified", 'createdAt', 'updatedAt')
      .where(
        (user) => or(
          user.email.eq(identifire),
          user.phone.eq(identifire),
          user.id.eq(identifire))
      )
      .first()
  }
  //*==== Create user =====================================
  create(createUserDto: CreateUserDto) {
    return this.userTable
      .create(createUserDto);
  }
  //*==== Update user =====================================
  update(id: string, updateUserDto: UpdateBrandDto) {
    return this.userTable
      .whereUnique({ id })
      .updateFirst(updateUserDto)
  }
  //*==== Update password =====================================
  updatePassword(id: string, password: string) {
    return this.userTable
      .whereUnique({ id })
      .updateFirst({ password })
  }
  //*==== Find all user =====================================
  findAll() {
    return this.userTable
      .select("id", "name", "email", "phone", "role", "isVerified", "createdAt", "updatedAt")
      .all()
  }
  //*==== Delete user =====================================
  remove(id: string) {
    return this.userTable
      .whereUnique({ id })
      .deleteFirst()
  }
}
