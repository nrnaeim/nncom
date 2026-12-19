import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from "@nestjs/config"
import { TokenService } from './services/token.services.js';
import { validateEnv } from './config/config.js';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv
    })
  ],
  controllers: [AppController],
  providers: [AppService, TokenService],
})
export class AppModule { }
