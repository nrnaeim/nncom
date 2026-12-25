import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from "cookie-parser"
import { log } from 'console';
import { HttpExceptionFilter } from '@common/exception.filter.js';
import { UtilsService } from '@utils/utils.service.js';
import { ResponseInterceptor } from '@common/response.interceptor.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser(process.env["COOKEI_SECRET"]))
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter())
  app.useGlobalInterceptors(new ResponseInterceptor())
  const PORT = process.env.PORT ?? 3000;
  await app.listen(PORT, () =>
    log(`Server running on http://localhost:${PORT}`),
  );
}
await bootstrap();
