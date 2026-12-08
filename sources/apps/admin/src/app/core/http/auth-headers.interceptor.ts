import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Skeleton: will add `Authorization: Bearer <token>` and `X-Tenant-Id: <tenant>` once auth exists.
 * No-op for now.
 */
export const authHeadersInterceptor: HttpInterceptorFn = (req, next) => {
  // TODO: const token = ...; const tenantId = ...; req = req.clone({ setHeaders: { ... } });
  return next(req);
};
