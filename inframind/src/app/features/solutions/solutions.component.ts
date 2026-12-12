import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent, SectionComponent, CardComponent, CtaBannerComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { SolutionMapComponent } from './solution-map.component';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [CommonModule, HeroComponent, SectionComponent, CardComponent, CtaBannerComponent, SolutionMapComponent],
  templateUrl: './solutions.component.html',
})
export class SolutionsComponent {
  private readonly contentService = inject(ContentService);
  readonly solutions = toSignal(this.contentService.getSolutions(), { initialValue: [] });
}
