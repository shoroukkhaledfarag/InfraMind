import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [CommonModule, TranslatePipe, RevealDirective],
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss',
})
export class SectionComponent {
  @Input() titleKey = '';
  @Input() subtitleKey = '';
  @Input() eyebrowKey = '';
  @Input() sectionId = '';
  @Input() alt = false;
  @Input() centered = false;
  /** Optional number shown before the eyebrow, e.g. "02" */
  @Input() index = '';
}
