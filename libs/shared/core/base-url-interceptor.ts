import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environment';

//points requisiton to the server if there is no domain passed
export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.startsWith('http')) {
      return next(req);
    }
    const apiReq = req.clone({
      url: `${environment.apiUrl}${req.url}`
    });
    return next(apiReq);
};
