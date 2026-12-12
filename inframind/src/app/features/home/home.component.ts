import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  HeroComponent,
  SectionComponent,
  CardComponent,
  ButtonComponent,
  CtaBannerComponent,
  RevealDirective,
} from '@shared/components';
import { ContentService } from '@core/services/content.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe, HeroComponent, SectionComponent, CardComponent, ButtonComponent, CtaBannerComponent, RevealDirective],
  templateUrl: './home.component.html',
  styles: `
    .vendor-strip {
      background: #f2f6fa;
      border-bottom: 1px solid #e3ebf2;
      padding: 22px 0;
    }
    .vendor-strip__inner {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px 28px;
    }
    .vendor-strip__label { font-size: 0.625rem; color: #43586e; }
    .vendor-strip__names {
      display: flex;
      flex-wrap: wrap;
      gap: 12px 28px;
      a { font-size: 1rem; font-weight: 700; color: #1d3a57; }
      a:hover { color: var(--color-secondary); }
    }
    .view-all { margin-top: 2rem; }
  `,
})
export class HomeComponent {
  private readonly contentService = inject(ContentService);
  readonly solutions = toSignal(this.contentService.getSolutions(), { initialValue: [] });
  readonly industries = toSignal(this.contentService.getIndustries(), { initialValue: [] });
  readonly brands = toSignal(this.contentService.getBrands(), { initialValue: [] });

  pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}
