import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent, SectionComponent, CardComponent, CtaBannerComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, HeroComponent, SectionComponent, CardComponent, CtaBannerComponent],
  templateUrl: './brands.component.html',
})
export class BrandsComponent {
  private readonly contentService = inject(ContentService);
  readonly brands = toSignal(this.contentService.getBrands(), { initialValue: [] });
}
