import { Injectable } from '@angular/core';
import { ThemeConfig } from '@core/models';
import { themeConfig } from '@core/config/active-brand';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly config: ThemeConfig = themeConfig;

  get config$(): ThemeConfig {
    return this.config;
  }

  applyTheme(): void {
    const root = document.documentElement;
    const { colors, typography, borderRadius, spacing } = this.config;

    Object.entries(colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${this.toKebabCase(key)}`, value);
    });

    root.style.setProperty('--font-family', typography.fontFamily);
    root.style.setProperty('--font-family-heading', typography.fontFamilyHeading);
    root.style.setProperty('--font-size-base', typography.fontSizeBase);
    root.style.setProperty('--line-height-base', typography.lineHeightBase);

    Object.entries(borderRadius).forEach(([key, value]) => {
      root.style.setProperty(`--radius-${key}`, value);
    });

    Object.entries(spacing).forEach(([key, value]) => {
      root.style.setProperty(`--spacing-${key}`, value);
    });
  }

  private toKebabCase(str: string): string {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  }
}
