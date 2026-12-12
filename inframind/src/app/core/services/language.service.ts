import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { brandConfig } from '@core/config/active-brand';

export type SupportedLanguage = 'en' | 'ar';

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  direction: 'ltr' | 'rtl';
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly storageKey = `${brandConfig.id}-language`;
  private readonly document = inject(DOCUMENT);
  /** False while prerendering at build time (no address bar or local storage there) */
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly languages: LanguageOption[] = [
    { code: 'en', label: 'EN', direction: 'ltr' },
    { code: 'ar', label: 'عربي', direction: 'rtl' },
  ];

  readonly defaultLanguage: SupportedLanguage = 'en';

  async initialize(): Promise<void> {
    // ?lang=ar in the address wins (used by hreflang links and shared Arabic links), then the saved choice
    const fromUrl = this.isBrowser ? new URLSearchParams(window.location.search).get('lang') : null;
    const saved = this.isBrowser ? localStorage.getItem(this.storageKey) : null;
    const initial = [fromUrl, saved].find((l): l is SupportedLanguage => !!l && this.isSupported(l)) ?? this.defaultLanguage;
    await this.setLanguage(initial);
  }

  get currentLanguage(): SupportedLanguage {
    const lang = this.translate.getCurrentLang() || this.translate.getFallbackLang() || this.defaultLanguage;
    return this.isSupported(lang) ? lang : this.defaultLanguage;
  }

  get currentDirection(): 'ltr' | 'rtl' {
    return this.getLanguageOption(this.currentLanguage)?.direction ?? 'ltr';
  }

  async setLanguage(lang: SupportedLanguage): Promise<void> {
    if (!this.isSupported(lang)) {
      return;
    }

    await firstValueFrom(this.translate.use(lang));
    if (this.isBrowser) localStorage.setItem(this.storageKey, lang);

    const option = this.getLanguageOption(lang);
    this.document.documentElement.lang = lang;
    this.document.documentElement.dir = option?.direction ?? 'ltr';
  }

  toggleLanguage(): void {
    const next = this.currentLanguage === 'en' ? 'ar' : 'en';
    void this.setLanguage(next);
  }

  private isSupported(lang: string): lang is SupportedLanguage {
    return this.languages.some((l) => l.code === lang);
  }

  private getLanguageOption(lang: SupportedLanguage): LanguageOption | undefined {
    return this.languages.find((l) => l.code === lang);
  }
}
