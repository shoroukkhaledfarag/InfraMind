import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent, SectionComponent, CardComponent, CtaBannerComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, HeroComponent, SectionComponent, CardComponent, CtaBannerComponent],
  templateUrl: './services.component.html',
})
export class ServicesComponent {
  private readonly contentService = inject(ContentService);
  readonly services = toSignal(this.contentService.getServices(), { initialValue: [] });
}
