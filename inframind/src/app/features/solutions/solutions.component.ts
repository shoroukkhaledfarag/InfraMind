import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeroComponent, SectionComponent, CardComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroComponent, SectionComponent, CardComponent],
  templateUrl: './solutions.component.html',
  styles: `.card-link { text-decoration: none; color: inherit; display: block; }`,
})
export class SolutionsComponent {
  private readonly contentService = inject(ContentService);
  readonly solutions = toSignal(this.contentService.getSolutions(), { initialValue: [] });
}
