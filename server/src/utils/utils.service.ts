import { Injectable } from "@nestjs/common";
import { type ClassConstructor, plainToInstance } from "class-transformer";

@Injectable()
export class UtilsService {
    shapeObject<T>(target: ClassConstructor<T>, plain: unknown) {
        return plainToInstance(target, plain, {
            enableImplicitConversion: true,
            excludeExtraneousValues: true,
        })
    }

    capitalize(text: string) {
        return `${text[0].toUpperCase()}${text.slice(1).toLowerCase()}`
    }
}