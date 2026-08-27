import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import {
  HeroComponent,
  SectionComponent,
  CardComponent,
  ButtonComponent,
} from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, CardComponent, ButtonComponent],
  templateUrl: './home.component.html',
  styles: `
    .grid--3 {
      @media (min-width: 768px) { grid-template-columns: repeat(3, 1fr); }
    }
    .cta-banner {
      text-align: center;
      padding: 3rem 2rem;
      background: var(--color-gradient);
      border-radius: var(--radius-lg);
      color: white;
      h2 { color: white; margin-bottom: 1rem; }
      p { color: rgba(255,255,255,0.85); margin-bottom: 1.5rem; max-width: 500px; margin-inline: auto; }
    }
  `,
})
export class HomeComponent {
  private readonly contentService = inject(ContentService);
  readonly solutions = toSignal(this.contentService.getSolutions(), { initialValue: [] });
  readonly industries = toSignal(this.contentService.getIndustries(), { initialValue: [] });
  readonly brands = toSignal(this.contentService.getBrands(), { initialValue: [] });
}
