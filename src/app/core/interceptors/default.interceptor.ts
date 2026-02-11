import { HttpInterceptorFn } from '@angular/common/http';

/** Interceptor base que reenvía la solicitud sin modificarla. */
export const defaultInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
