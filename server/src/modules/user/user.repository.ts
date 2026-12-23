import { Injectable } from "@nestjs/common";
import { db } from "@prisma/db.js";
import { CreateUserDto, UpdateUserDto } from "./user.dto.js";
import { or } from "@prisma/orm-family-sql/orm-client";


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
  update(id: string, updateUserDto: UpdateUserDto) {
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
