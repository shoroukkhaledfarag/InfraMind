import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, ContactFormComponent } from '@shared/components';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, ContactFormComponent],
  templateUrl: './contact.component.html',
  styles: `
    .contact-grid {
      display: grid; gap: 3rem;
      @media (min-width: 768px) { grid-template-columns: 1fr 1.5fr; }
    }
    .contact-info h2 { margin-bottom: 1.5rem; }
    .contact-info__item {
      margin-bottom: 1.5rem;
      strong { display: block; margin-bottom: 0.25rem; color: var(--color-primary); }
      a { color: var(--color-secondary); &:hover { text-decoration: underline; } }
      p { color: var(--color-text-muted); line-height: 1.6; }
    }
    .contact-form-wrapper h2 { margin-bottom: 1.5rem; }
  `,
})
export class ContactComponent {}
