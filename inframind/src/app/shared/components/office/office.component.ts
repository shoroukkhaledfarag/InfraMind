import { Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { brandConfig } from '@core/config/active-brand';
import { RevealDirective } from '../../directives/reveal.directive';

/** "Our Office": head office details beside an embedded Google Map. */
@Component({
  selector: 'app-office',
  standalone: true,
  imports: [TranslatePipe, RevealDirective],
  templateUrl: './office.component.html',
  styleUrl: './office.component.scss',
})
export class OfficeComponent {
  readonly brand = brandConfig;

  /** Keyless Google Maps embed; the address query is fixed brand config, so it is safe to trust. */
  readonly mapEmbed = this.brand.contact.mapQuery
    ? inject(DomSanitizer).bypassSecurityTrustResourceUrl(
        `https://maps.google.com/maps?q=${encodeURIComponent(this.brand.contact.mapQuery)}&z=16&output=embed`
      )
    : null;
}
