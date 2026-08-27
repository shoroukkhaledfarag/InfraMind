import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, TranslatePipe, ButtonComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  @Input() titleKey = '';
  @Input() subtitleKey = '';
  @Input() eyebrowKey = '';
  @Input() primaryCtaKey = '';
  @Input() primaryCtaRoute = '';
  @Input() secondaryCtaKey = '';
  @Input() secondaryCtaRoute = '';
  @Input() compact = false;
}
