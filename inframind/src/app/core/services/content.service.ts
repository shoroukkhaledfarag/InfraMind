import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay, map } from 'rxjs';
import {
  NavItem,
  SolutionItem,
  IndustryItem,
  BrandItem,
  ServiceItem,
} from '@core/models';
import { brandConfig } from '@core/config/active-brand';

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);
  private readonly brandId = brandConfig.id;
  private readonly basePath = `brands/${this.brandId}/data`;

  private navigation$?: Observable<NavItem[]>;
  private solutions$?: Observable<SolutionItem[]>;
  private industries$?: Observable<IndustryItem[]>;
  private brands$?: Observable<BrandItem[]>;
  private services$?: Observable<ServiceItem[]>;

  getNavigation(): Observable<NavItem[]> {
    if (!this.navigation$) {
      this.navigation$ = this.http
        .get<NavItem[]>(`${this.basePath}/navigation.json`)
        .pipe(
          map((items) => this.sortNavItems(items)),
          shareReplay(1)
        );
    }
    return this.navigation$;
  }

  getFlatNavigation(): Observable<NavItem[]> {
    return this.getNavigation().pipe(map((items) => this.flattenNavItems(items)));
  }

  private sortNavItems(items: NavItem[]): NavItem[] {
    return [...items]
      .sort((a, b) => a.order - b.order)
      .map((item) => ({
        ...item,
        children: item.children ? this.sortNavItems(item.children) : undefined,
      }));
  }

  private flattenNavItems(items: NavItem[]): NavItem[] {
    return this.sortNavItems(items).flatMap((item) => {
      if (item.children?.length) {
        return this.flattenNavItems(item.children);
      }

      return item.route ? [item] : [];
    });
  }

  getSolutions(): Observable<SolutionItem[]> {
    if (!this.solutions$) {
      this.solutions$ = this.http
        .get<SolutionItem[]>(`${this.basePath}/solutions.json`)
        .pipe(
          map((items) => [...items].sort((a, b) => a.order - b.order)),
          shareReplay(1)
        );
    }
    return this.solutions$;
  }

  getSolutionBySlug(slug: string): Observable<SolutionItem | undefined> {
    return this.getSolutions().pipe(
      map((items) => items.find((item) => item.slug === slug))
    );
  }

  getIndustries(): Observable<IndustryItem[]> {
    if (!this.industries$) {
      this.industries$ = this.http
        .get<IndustryItem[]>(`${this.basePath}/industries.json`)
        .pipe(
          map((items) => [...items].sort((a, b) => a.order - b.order)),
          shareReplay(1)
        );
    }
    return this.industries$;
  }

  getBrands(): Observable<BrandItem[]> {
    if (!this.brands$) {
      this.brands$ = this.http
        .get<BrandItem[]>(`${this.basePath}/brands.json`)
        .pipe(
          map((items) => [...items].sort((a, b) => a.order - b.order)),
          shareReplay(1)
        );
    }
    return this.brands$;
  }

  getBrandBySlug(slug: string): Observable<BrandItem | undefined> {
    return this.getBrands().pipe(
      map((items) => items.find((item) => item.slug === slug))
    );
  }

  getServices(): Observable<ServiceItem[]> {
    if (!this.services$) {
      this.services$ = this.http
        .get<ServiceItem[]>(`${this.basePath}/services.json`)
        .pipe(
          map((items) => [...items].sort((a, b) => a.order - b.order)),
          shareReplay(1)
        );
    }
    return this.services$;
  }
}
