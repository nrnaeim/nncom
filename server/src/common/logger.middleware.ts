import { log } from "console";
import { NextFunction, Request, Response } from "express";
import { Injectable, NestMiddleware } from "@nestjs/common";


@Injectable()
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const receiveTime = new Date()
        const timeStamps = receiveTime.toISOString()
        const method = req.method
        const path = req.path
        res.on("finish", () => {
            const endTime = new Date()
            const statusCode = res.statusCode
            const processTime = endTime.getTime() - receiveTime.getTime()
            log(`[${timeStamps}] ${method} ${path} ${statusCode} ${processTime}ms`)
        })
        next()
    }
}