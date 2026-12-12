import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, CardComponent, ContactFormComponent, RevealDirective } from '@shared/components';

/** Partner With Us: who we partner with, the benefits, and a partner enquiry form. */
@Component({
  selector: 'app-partner',
  standalone: true,
  imports: [TranslatePipe, HeroComponent, SectionComponent, CardComponent, ContactFormComponent, RevealDirective],
  template: `
    <app-hero titleKey="partner.hero.title" subtitleKey="partner.hero.subtitle" [compact]="true" icon="users" />

    <app-section titleKey="partner.benefits.title" subtitleKey="partner.benefits.subtitle">
      <p class="partner-intro" appReveal>{{ 'partner.intro' | translate }}</p>
      <div class="grid grid--3">
        @for (benefit of benefits; track benefit.key) {
          <app-card
            [icon]="benefit.icon"
            [titleKey]="'partner.benefits.' + benefit.key + '.title'"
            [descriptionKey]="'partner.benefits.' + benefit.key + '.description'"
          />
        }
      </div>
    </app-section>

    <app-section [alt]="true">
      <div class="contact-card partner-form" appReveal>
        <h2>{{ 'partner.form.title' | translate }}</h2>
        <p class="partner-form__sub">{{ 'partner.form.subtitle' | translate }}</p>
        <app-contact-form variant="partner" submitLabelKey="partner.form.submit" />
      </div>
    </app-section>
  `,
  styles: `
    .partner-intro {
      max-width: 760px;
      margin: -0.5rem 0 2rem;
      font-size: 1.125rem;
      line-height: 1.6;
      color: var(--color-text-muted);
    }
    .partner-form { max-width: 860px; margin: 0 auto; }
    .partner-form h2 { margin-bottom: 0.5rem; }
    .partner-form__sub { margin-bottom: 1.5rem; color: var(--color-text-muted); }
  `,
})
export class PartnerComponent {
  readonly benefits = [
    { key: 'portfolio', icon: 'layers' },
    { key: 'support', icon: 'users' },
    { key: 'growth', icon: 'globe' },
  ];
}
