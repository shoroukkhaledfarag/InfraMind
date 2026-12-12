import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [TranslatePipe, ButtonComponent, RevealDirective],
  template: `
    <section class="cta">
      <div class="container">
        <div class="cta__box" appReveal>
          <div class="cta__copy">
            <h2>{{ 'home.cta.title' | translate }}</h2>
            <p>{{ 'home.cta.subtitle' | translate }}</p>
          </div>
          <app-button variant="primary" size="lg" route="/contact" labelKey="home.cta.button" />
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta {
      background: #071c33;
      padding: 58px 0 0;
    }
    .cta__box {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 24px;
      padding: 40px 42px;
      border: 1px solid #315979;
      border-radius: 12px;
      background: linear-gradient(160deg, #103a64 0%, #10473e 90%);
    }
    .cta__copy {
      flex: 1;
      min-width: min(260px, 100%);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    h2 {
      margin: 0;
      color: #fff;
      font-size: clamp(1.5rem, 3vw, 2.1875rem);
      letter-spacing: -0.025em;
    }
    p {
      margin: 0;
      color: #d2e4ef;
      font-size: 0.9375rem;
      line-height: 23px;
    }
  `,
})
export class CtaBannerComponent {}
