import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { TokenService } from './services/token.services.js';
import { validateEnv } from './config/config.js';
import { EnvServices } from './services/env.services.js';
import { UserModule } from './modules/user/user.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { BrandModule } from './modules/brand/brand.module.js';
import { CartModule } from './modules/cart/cart.module.js';
import { CategoryModule } from './modules/category/category.module.js';
import { OrderModule } from './modules/order/order.module.js';
import { PaymentModule } from './modules/payment/payment.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    AuthModule,
    BrandModule,
    CartModule,
    CategoryModule,
    OrderModule,
    PaymentModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService, TokenService, EnvServices],
})
export class AppModule { }
