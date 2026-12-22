import { log } from 'console';
import { db } from '../../prisma/db.js';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateUserDto, UpdatePasswordDto } from './user.dto.js';
import { UpdateBrandDto } from '../brand/dto/update-brand.dto.js';

@Injectable()
export class UserRepository implements OnModuleInit {
  userTable: typeof db.orm.public.User;

  onModuleInit() {
    this.userTable = db.orm.public.User;
  }

  //*==== Find by ID without password =====================================
  findByIdWithOutPassword(id: string) {
    return this.userTable
      .select('id', 'name', 'phone', 'email', 'role', "isVerified", 'createdAt', 'updatedAt')
      .whereUnique({ id })
      .first();
  }

  //*==== Find by ID without password =====================================
  findByIdWithPassword(id: string) {
    return this.userTable
      .whereUnique({ id })
      .first();
  }

  //*==== Find by phone with password =====================================
  findByPhoneWithPassword(phone: string) {
    return this.userTable
      .whereUnique({ phone })
      .first();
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
