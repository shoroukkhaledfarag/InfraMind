import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, CardComponent } from '@shared/components';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, CardComponent],
  templateUrl: './about.component.html',
  styles: `
    .leadership-card {
      max-width: 600px;
      margin-inline: auto;
      text-align: center;
      &__avatar {
        width: 80px; height: 80px; border-radius: 50%;
        background: var(--color-gradient);
        color: white; font-weight: 700; font-size: 1.5rem;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 1rem;
      }
      &__role { color: var(--color-secondary); font-weight: 600; margin-bottom: 1rem; }
    }
  `,
})
export class AboutComponent {}
