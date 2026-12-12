import { Component, effect, inject } from '@angular/core';
import { SeoService } from '@core/services/seo.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HeroComponent, CtaBannerComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { BrandItem } from '@core/models';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-brand-detail',
  standalone: true,
  imports: [CommonModule, HeroComponent, CtaBannerComponent],
  templateUrl: './brand-detail.component.html',
})
export class BrandDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly brand = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.contentService.getBrandBySlug(params.get('slug') ?? ''))
    ),
    { initialValue: undefined as BrandItem | undefined }
  );

  constructor() {
    effect(() => {
      const item = this.brand();
      if (item) this.seo.set({ titleKey: item.titleKey, descriptionKey: item.descriptionKey });
    });
  }
}
