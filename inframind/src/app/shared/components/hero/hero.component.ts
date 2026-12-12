import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroWordsPipe } from './hero-words.pipe';
import { Logo3dComponent } from '../logo-3d/logo-3d.component';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, TranslatePipe, ButtonComponent, HeroWordsPipe, Logo3dComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  @Input() titleKey = '';
  /** Optional key for a phrase at the end of the title to highlight in mint */
  @Input() accentKey = '';
  @Input() subtitleKey = '';
  @Input() eyebrowKey = '';
  @Input() primaryCtaKey = '';
  @Input() primaryCtaRoute: string | string[] = '';
  @Input() secondaryCtaKey = '';
  @Input() secondaryCtaRoute = '';
  @Input() compact = false;
  /** Compact hero: show the 3D InfraMind logo instead of the network motif */
  @Input() logo3d = false;
  /** Line icon name from public/design shown in the compact hero motif */
  @Input() icon = 'network';
}
