import { Injectable, inject } from '@angular/core';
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

  readonly languages: LanguageOption[] = [
    { code: 'en', label: 'EN', direction: 'ltr' },
    { code: 'ar', label: 'عربي', direction: 'rtl' },
  ];

  readonly defaultLanguage: SupportedLanguage = 'en';

  async initialize(): Promise<void> {
    const saved = localStorage.getItem(this.storageKey) as SupportedLanguage | null;
    const initial = saved && this.isSupported(saved) ? saved : this.defaultLanguage;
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
    localStorage.setItem(this.storageKey, lang);

    const option = this.getLanguageOption(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = option?.direction ?? 'ltr';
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
