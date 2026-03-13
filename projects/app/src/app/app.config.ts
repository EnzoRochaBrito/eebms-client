import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { baseUrlInterceptor } from "../../../../libs/shared/core/base-url-interceptor";
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([baseUrlInterceptor]))
  ]
};
