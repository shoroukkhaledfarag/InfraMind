import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { brandConfig } from '@core/config/active-brand';

@Injectable()
export class BrandTranslateLoader implements TranslateLoader {
  private readonly http = inject(HttpClient);

  getTranslation(lang: string): Observable<TranslationObject> {
    const path = `brands/${brandConfig.id}/i18n/${lang}.json`;
    return this.http.get<TranslationObject>(path);
  }
}
