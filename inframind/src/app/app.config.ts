import { ApplicationConfig, APP_INITIALIZER } from '@angular/core';
import { provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideTranslateService, provideTranslateLoader } from '@ngx-translate/core';
import { routes } from './app.routes';
import { appInitializer } from '@core/initializers/app.initializer';
import { ContactService } from '@core/services/contact/contact.service';
import { EmailjsContactService } from '@core/services/contact/emailjs-contact.service';
import { EMAILJS_CONFIG } from '@core/tokens/contact.tokens';
import { contactConfig } from '@core/config/active-brand';
import { BrandTranslateLoader } from '@core/loaders/brand-translate.loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'disabled',
        anchorScrolling: 'enabled',
      }),
    ),
    provideHttpClient(),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateLoader(BrandTranslateLoader),
    }),
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializer,
      multi: true,
    },
    {
      provide: ContactService,
      useClass: EmailjsContactService,
    },
    { provide: EMAILJS_CONFIG, useValue: contactConfig },
  ],
};
