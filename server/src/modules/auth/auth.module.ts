import { UserModule } from '@modules/user/user.module.js';
import { Module } from '@nestjs/common';
import { SecurityModule } from '@security/security.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';


@Module({
  imports: [SecurityModule, UserModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule { }
