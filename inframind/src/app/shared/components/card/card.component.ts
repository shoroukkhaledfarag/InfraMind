import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, TranslatePipe, RouterLink],
  hostDirectives: [RevealDirective],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input() titleKey = '';
  @Input() descriptionKey = '';
  @Input() icon = '';
  @Input() image = '';
  @Input() imageAlt = '';
  /** When set, the whole card links here */
  @Input() ctaRoute = '';
  @Input() tagKey = '';
  @Input() tagNumber = '';
  @Input() dark = false;
  @Input() iconTone: 'blue' | 'green' = 'blue';
}
