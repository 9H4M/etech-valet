import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Response } from 'express';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class AuthTokenInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const response = context.switchToHttp().getResponse<Response>();

        return next.handle().pipe(
            map((data) => {
                if (data.access_token) {
                    // Set Authorization header
                    response.setHeader('Authorization', `Bearer ${data.access_token}`);

                    // Or set cookie
                    response.cookie('access_token', data.access_token, {
                        httpOnly: true,
                        secure: process.env.NODE_ENV === 'production',
                        maxAge: 15 * 60 * 1000,
                    });
                }

                // Remove tokens from response body for security
                const { access_token, refresh_token, ...safeData } = data;
                return safeData;
            }),
        );
    }
}