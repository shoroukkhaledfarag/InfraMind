import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { HeroComponent, SectionComponent, CtaBannerComponent, RevealDirective, OfficeComponent } from '@shared/components';
import { ContentService } from '@core/services/content.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe, HeroComponent, SectionComponent, CtaBannerComponent, RevealDirective, OfficeComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly content = inject(ContentService);

  readonly solutions = toSignal(this.content.getSolutions(), { initialValue: [] });
  readonly industries = toSignal(this.content.getIndustries(), { initialValue: [] });

  readonly values = [
    { key: 'excellence', icon: 'award' },
    { key: 'partnership', icon: 'users' },
    { key: 'innovation', icon: 'pulse' },
  ];
}
