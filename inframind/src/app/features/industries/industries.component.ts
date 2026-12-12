import { Component, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HeroComponent, SectionComponent, CtaBannerComponent, RevealDirective, AsArrayPipe } from '@shared/components';
import { ContentService } from '@core/services/content.service';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [TranslatePipe, HeroComponent, SectionComponent, CtaBannerComponent, RevealDirective, AsArrayPipe],
  templateUrl: './industries.component.html',
  styleUrl: './industries.component.scss',
})
export class IndustriesComponent {
  private readonly contentService = inject(ContentService);
  readonly industries = toSignal(this.contentService.getIndustries(), { initialValue: [] });
}
