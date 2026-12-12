import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideServerRouting } from '@angular/ssr';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { localAssetsInterceptor } from '@core/interceptors/local-assets.interceptor';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideServerRouting(serverRoutes),
    // At build time there is no web server: read brand JSON straight from disk
    provideHttpClient(withInterceptors([localAssetsInterceptor])),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
