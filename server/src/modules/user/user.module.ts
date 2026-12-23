import { Module } from "@nestjs/common";
import { SecurityModule } from "@security/security.module.js";
import { UserController } from "./user.controller.js";
import { UserService } from "./user.service.js";
import { UserRepository } from "./user.repository.js";


@Module({
  imports: [SecurityModule],
  controllers: [UserController],
  providers: [UserService, UserRepository],
  exports: [UserService, UserRepository]
})
export class UserModule { }
