import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { HeroComponent, ButtonComponent, RevealDirective, AsArrayPipe } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { SeoService } from '@core/services/seo.service';
import { SolutionItem } from '@core/models';

@Component({
  selector: 'app-solution-detail',
  standalone: true,
  imports: [RouterLink, TranslatePipe, HeroComponent, ButtonComponent, RevealDirective, AsArrayPipe],
  templateUrl: './solution-detail.component.html',
  styleUrl: './solution-detail.component.scss',
})
export class SolutionDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(ContentService);
  private readonly seo = inject(SeoService);

  readonly solution = toSignal(
    this.route.paramMap.pipe(switchMap((params) => this.contentService.getSolutionBySlug(params.get('slug') ?? ''))),
    { initialValue: undefined as SolutionItem | undefined }
  );

  private readonly allIndustries = toSignal(this.contentService.getIndustries(), { initialValue: [] });
  private readonly allBrands = toSignal(this.contentService.getBrands(), { initialValue: [] });

  /** Industries this solution is most relevant to */
  readonly industries = computed(() => {
    const ids = this.solution()?.industries ?? [];
    return this.allIndustries().filter((i) => ids.includes(i.id));
  });

  /** The brand (product) behind this solution, if any */
  readonly product = computed(() => this.allBrands().find((b) => b.slug === this.solution()?.brand));

  constructor() {
    effect(() => {
      const item = this.solution();
      if (item) this.seo.set({ titleKey: item.titleKey, descriptionKey: item.descriptionKey });
    });
  }
}
