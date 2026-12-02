import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoggerService } from '../services/logger.service';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const logger = inject(LoggerService);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {

      if (err.status === 401) {
        // want redirect to login if token empty or token expired
      }

      logger.error('HTTP Error: ', {
        url: req.url,
        status: err.status,
        message: err.message
      })

      return throwError(() => err);
    })
  );
};
