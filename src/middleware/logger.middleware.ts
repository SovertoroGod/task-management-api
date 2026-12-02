import { NestMiddleware } from "@nestjs/common";
import { NextFunction, Request } from "express";
export class LoggerMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        console.log(`${req.method} ${req.originalUrl} : ${req.baseUrl}`);
        next();
    }
}