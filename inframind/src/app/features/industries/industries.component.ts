import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent, SectionComponent, CardComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [CommonModule, HeroComponent, SectionComponent, CardComponent],
  templateUrl: './industries.component.html',
  styles: `
    .grid--2 {
      @media (min-width: 768px) { grid-template-columns: repeat(2, 1fr); }
    }
  `,
})
export class IndustriesComponent {
  private readonly contentService = inject(ContentService);
  readonly industries = toSignal(this.contentService.getIndustries(), { initialValue: [] });
}
