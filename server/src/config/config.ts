import { log } from 'console';
import { plainToInstance, Transform } from 'class-transformer';
import {
  IsEnum,
  IsNumber,
  IsPositive,
  IsString,
  validateSync,
} from 'class-validator';

enum NODE_ENV {
  Development = 'development',
  Production = 'production',
}

export class EnvVariables {
  @IsEnum(NODE_ENV)
  NODE_ENV: NODE_ENV;

  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => (typeof value === 'number' ? Number(value) : value))
  PORT: number;

  @IsString()
  DATABASE_URL: string;

  @IsString()
  ARGON2_SECRET: string;

  //*==== Access token =====================================
  @IsString()
  ACCESS_TOKEN_SECRET_KEY: string;

  @IsString()
  ACCESS_TOKEN_PUBLIC_KEY: string;

  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => (typeof value === 'number' ? Number(value) : value))
  ACCESS_TOKEN_EXPIRES_IN: number;

  //*==== Refresh token =====================================
  @IsString()
  REFRESH_TOKEN_SECRET_KEY: string;

  @IsString()
  REFRESH_TOKEN_PUBLIC_KEY: string;

  @IsNumber()
  @IsPositive()
  @Transform(({ value }) => (typeof value === 'number' ? Number(value) : value))
  REFRESH_TOKEN_EXPIRE_IN: number;
}

export function validateEnv(config: Record<string, unknown>) {
  const configInstance = plainToInstance(EnvVariables, config, {
    enableImplicitConversion: true,
  });

  const error = validateSync(configInstance, {
    whitelist: true,
  });

  if (error.length > 0) {
    const errors = error
      .map(
        (err) =>
          `${err.property}: ${Object.values(err.constraints ?? {}).join(', ')}`,
      )
      .join(';\n');
    log(`Environment variables validation failed:\n${errors}`);
    process.exit(1);
  }

  return configInstance;
}
