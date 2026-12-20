import { db } from "../../prisma/db.js";
import { ConflictException, Injectable, OnModuleInit } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto.js";
import argon2 from "argon2"
import { log } from "console";



@Injectable()
export class UserRepository implements OnModuleInit {
    userTable: typeof db.orm.public.User

    onModuleInit() {
        this.userTable = db.orm.public.User
    }

    findByPhoneWithOutPassword(phone: string) {
        return this.userTable
            .select("id", "name", "phone", "email", "role", "createdAt", "updatedAt")
            .whereUnique({ phone })
            .first()
    }

    findByPhoneWithPassword(phone: string) {
        return this.userTable
            .whereUnique({ phone })
            .first()
    }

    async create(createUserDto: CreateUserDto) {
        const { phone } = createUserDto
        const isUserExist = await this.findByPhoneWithOutPassword(phone)
        if (isUserExist) {
            throw new ConflictException("Phone already used")
        }
        createUserDto.password = await argon2.hash(createUserDto.password)
        return this.userTable.create(createUserDto)
    }




}