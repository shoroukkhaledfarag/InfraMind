import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { brandConfig } from '@core/config/active-brand';

/** Route data shape: { seo: { titleKey, descriptionKey } } */
export interface SeoKeys {
  titleKey?: string;
  descriptionKey?: string;
}

/**
 * Keeps the page title, meta description and Open Graph / Twitter tags in step
 * with the current page and language. Detail pages call `set()` once their item loads.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  private keys: SeoKeys = {};

  init(): void {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.keys = this.routeKeys(this.router.routerState.snapshot.root);
      this.apply();
    });
    this.translate.onLangChange.subscribe(() => this.apply());
  }

  set(keys: SeoKeys): void {
    this.keys = keys;
    this.apply();
  }

  private routeKeys(route: ActivatedRouteSnapshot): SeoKeys {
    let keys: SeoKeys = {};
    for (let r: ActivatedRouteSnapshot | null = route; r; r = r.firstChild) {
      if (r.data['seo']) keys = r.data['seo'];
    }
    return keys;
  }

  private apply(): void {
    const t = (key?: string) => (key ? this.translate.instant(key) : '');
    const name = brandConfig.companyName;
    const pageTitle = t(this.keys.titleKey);
    const fullTitle = !pageTitle ? name : pageTitle.includes(name) ? pageTitle : `${pageTitle} | ${name}`;
    const description = t(this.keys.descriptionKey) || t('home.hero.subtitle');
    const url = brandConfig.website + this.router.url.split(/[?#]/)[0];
    const lang = this.translate.getCurrentLang() || 'en';

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: lang === 'ar' ? 'ar_EG' : 'en_US' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: description });

    this.setLink('canonical', lang === 'ar' ? `${url}?lang=ar` : url);
    // hreflang: English at the plain address, Arabic at ?lang=ar
    this.setLink('alternate', url, 'en');
    this.setLink('alternate', `${url}?lang=ar`, 'ar');
    this.setLink('alternate', url, 'x-default');
  }

  private setLink(rel: string, href: string, hreflang?: string): void {
    const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.rel = rel;
      if (hreflang) link.hreflang = hreflang;
      this.document.head.appendChild(link);
    }
    link.href = href;
  }
}
