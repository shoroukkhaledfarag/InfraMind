import { inject } from '@angular/core';
import { BrandService } from '@core/services/brand.service';
import { ThemeService } from '@core/services/theme.service';
import { LanguageService } from '@core/services/language.service';

export function appInitializer(): () => Promise<void> {
  const brandService = inject(BrandService);
  const themeService = inject(ThemeService);
  const languageService = inject(LanguageService);

  return async () => {
    themeService.applyTheme();
    brandService.applyFavicon();
    await languageService.initialize();
  };
}
