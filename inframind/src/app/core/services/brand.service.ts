import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BrandConfig } from '@core/models';
import { brandConfig } from '@core/config/active-brand';

@Injectable({ providedIn: 'root' })
export class BrandService {
  private readonly config: BrandConfig = brandConfig;
  private readonly document = inject(DOCUMENT);

  get id(): string {
    return this.config.id;
  }

  get companyName(): string {
    return this.config.companyName;
  }

  get taglineKey(): string {
    return this.config.taglineKey;
  }

  get logo(): BrandConfig['logo'] {
    return this.config.logo;
  }

  get favicon(): string {
    return this.config.favicon;
  }

  get contact(): BrandConfig['contact'] {
    return this.config.contact;
  }

  get social(): BrandConfig['social'] {
    return this.config.social;
  }

  get website(): string {
    return this.config.website;
  }

  get config$(): BrandConfig {
    return this.config;
  }

  applyFavicon(): void {
    const link = this.document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (link) {
      link.href = this.config.favicon;
    }
  }
}
