import { ExceptionFilter, Catch, HttpException, ArgumentsHost, HttpStatus } from "@nestjs/common";
import { UtilsService } from "@utils/utils.service.js";
import { log } from "console";
import { Request, Response } from "express";




@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const context = host.switchToHttp()
        const request = context.getRequest<Request>()
        const response = context.getResponse<Response>()

        const path = request.url
        const time = new Date().toISOString()

        const statusCode = exception instanceof HttpException
            ? exception.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR

        const exceptionResponse = exception instanceof HttpException
            ? exception.getResponse()
            : "Internal server error"


        let message: string | string[] = "Internal server error"

        if (typeof exceptionResponse === "string") {
            message = exceptionResponse
        } else if ("message" in exceptionResponse) {
            if (Array.isArray(exceptionResponse.message))
                message = exceptionResponse.message
            else if (typeof exceptionResponse.message === "string")
                message = exceptionResponse.message
        }

        response
            .status(statusCode)
            .json({ success: false, statusCode, message, path, time })
    }
}