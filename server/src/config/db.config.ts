import { plainToInstance, Transform } from "class-transformer"
import { IsEnum, IsNumber, IsPositive, IsString, validateSync } from "class-validator"
import { log } from "console"
enum NODE_ENV {
    Development = "development",
    Production = "production"
}

export class EnvVariables {
    @IsEnum(NODE_ENV)
    NODE_ENV: NODE_ENV

    @IsNumber()
    @IsPositive()
    @Transform(({ value }) => typeof value === "number" ? Number(value) : value)
    PORT: number

    @IsString()
    DATABASE_URL: string

    @IsString()
    PASETO_SECRET_KEY: string

    @IsString()
    PASETO_PUBLIC_KEY: string
}

export function validateEnv(config: Record<string, unknown>) {

    const configInstance = plainToInstance(EnvVariables, config, { enableImplicitConversion: true })

    const error = validateSync(configInstance, {
        whitelist: true
    })

    if (error.length > 0) {
        const errors = error
            .map(err => `${err.property}: ${Object.values(err.constraints ?? {}).join(", ")}`)
            .join(";\n")
        log(`Environment variables validation failed:\n${errors}`)
        process.exit(1)
    }

    return configInstance
}