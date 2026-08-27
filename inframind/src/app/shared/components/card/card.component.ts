import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, TranslatePipe, ButtonComponent],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input() titleKey = '';
  @Input() descriptionKey = '';
  @Input() icon = '';
  @Input() image = '';
  @Input() imageAlt = '';
  @Input() ctaKey = '';
  @Input() ctaRoute = '';
  @Input() ctaVariant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'outline';
  @Input() clickable = false;
}
