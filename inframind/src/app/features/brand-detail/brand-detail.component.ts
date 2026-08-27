import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, ButtonComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { BrandItem } from '@core/models';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-brand-detail',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, ButtonComponent],
  templateUrl: './brand-detail.component.html',
  styles: `
    .brand-logo { width: 80px; height: 80px; margin: 0 auto 1.5rem; }
    .detail-description { font-size: 1.125rem; max-width: 700px; margin: 0 auto 2rem; line-height: 1.7; }
  `,
})
export class BrandDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(ContentService);

  readonly brand = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.contentService.getBrandBySlug(params.get('slug') ?? ''))
    ),
    { initialValue: undefined as BrandItem | undefined }
  );
}
