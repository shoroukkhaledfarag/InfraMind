import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { HeroComponent, SectionComponent, ContactFormComponent, RevealDirective } from '@shared/components';
import { BrandService } from '@core/services/brand.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, TranslatePipe, HeroComponent, SectionComponent, ContactFormComponent, RevealDirective],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  readonly brand = inject(BrandService);
}
