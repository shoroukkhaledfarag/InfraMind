import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, ButtonComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { SolutionItem } from '@core/models';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-solution-detail',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, ButtonComponent],
  templateUrl: './solution-detail.component.html',
  styles: `
    .detail-icon { font-size: 4rem; margin-bottom: 1.5rem; }
    .detail-description { font-size: 1.125rem; max-width: 700px; margin: 0 auto 2rem; line-height: 1.7; }
    .detail-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  `,
})
export class SolutionDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly contentService = inject(ContentService);

  readonly solution = toSignal(
    this.route.paramMap.pipe(
      switchMap((params) => this.contentService.getSolutionBySlug(params.get('slug') ?? ''))
    ),
    { initialValue: undefined as SolutionItem | undefined }
  );
}
