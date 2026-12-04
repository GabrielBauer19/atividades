import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import type { Request, Response } from 'express';

@Catch()
export class HttpErrorFilter<T> implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const corpo = exception.getResponse() as any;

    res.status(status).json({
      statusCode: status,
      message: corpo.message ?? corpo,
      timestamp: new Date().toISOString(),
      path: req.url,
    });
  }
}