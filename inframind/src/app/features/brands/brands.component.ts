import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HeroComponent, SectionComponent, CardComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, RouterLink, HeroComponent, SectionComponent, CardComponent],
  templateUrl: './brands.component.html',
  styles: `.card-link { text-decoration: none; color: inherit; display: block; }`,
})
export class BrandsComponent {
  private readonly contentService = inject(ContentService);
  readonly brands = toSignal(this.contentService.getBrands(), { initialValue: [] });
}
