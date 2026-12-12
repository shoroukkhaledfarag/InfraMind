import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { HeroComponent, SectionComponent, ContactFormComponent, RevealDirective, AsArrayPipe } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { brandConfig } from '@core/config/active-brand';

/**
 * Request a Demo: a sales-qualified path, separate from general contact.
 * Opened from a solution or brand page as /request-demo/:slug, which pre-selects that solution.
 */
@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [TranslatePipe, HeroComponent, SectionComponent, ContactFormComponent, RevealDirective, AsArrayPipe],
  template: `
    <app-hero titleKey="demo.hero.title" subtitleKey="demo.hero.subtitle" [compact]="true" icon="screen" />

    <app-section [alt]="true">
      <div class="contact-grid">
        <aside class="contact-info" appReveal>
          <h2>{{ 'demo.whyTitle' | translate }}</h2>
          <ul class="demo-points">
            @for (point of 'demo.points' | translate | asArray; track point) {
              <li><span aria-hidden="true">✓</span>{{ point }}</li>
            }
          </ul>
          @if (email) {
            <div class="contact-info__item">
              <strong>{{ 'contact.info.email' | translate }}</strong>
              <a [href]="'mailto:' + email">{{ email }}</a>
            </div>
          }
        </aside>

        <div class="contact-card" appReveal style="--reveal-delay: 120ms">
          <h2>{{ 'demo.formTitle' | translate }}</h2>
          <app-contact-form variant="demo" submitLabelKey="demo.submit" [interest]="interest() | translate" />
        </div>
      </div>
    </app-section>
  `,
  styles: `
    .demo-points {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin: 1.5rem 0 0;
      padding: 0;
      list-style: none;
      li { display: flex; gap: 12px; line-height: 1.5; color: #d7e3ee; }
      span {
        display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center;
        width: 24px; height: 24px; border-radius: 50%;
        background: rgba(131, 240, 186, 0.15); color: #83f0ba; font-size: 0.8125rem; font-weight: 800;
      }
    }
  `,
})
export class DemoComponent {
  private readonly content = inject(ContentService);
  readonly email = brandConfig.contact.email;

  private readonly slug = toSignal(inject(ActivatedRoute).paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });
  private readonly solutions = toSignal(this.content.getSolutions(), { initialValue: [] });

  /** Title key of the solution to pre-select: matched by solution slug, or by the brand behind it */
  readonly interest = computed(() => {
    const slug = this.slug();
    const match = this.solutions().find((s) => s.slug === slug) ?? this.solutions().find((s) => s.brand === slug);
    return match?.titleKey ?? '';
  });
}
