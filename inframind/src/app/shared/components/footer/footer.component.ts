import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BrandService } from '@core/services/brand.service';
import { ContentService } from '@core/services/content.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly brandService = inject(BrandService);
  private readonly contentService = inject(ContentService);

  readonly navItems = toSignal(this.contentService.getFlatNavigation(), { initialValue: [] });
  readonly currentYear = new Date().getFullYear();
}
