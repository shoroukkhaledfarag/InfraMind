import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RevealDirective } from '@shared/components';
import { ContentService } from '@core/services/content.service';

/**
 * D27 diagram: how observability, service assurance and security testing fit together.
 * Each pillar lists the solutions whose `brand` matches it, so it updates with solutions.json.
 */
@Component({
  selector: 'app-solution-map',
  standalone: true,
  imports: [RouterLink, TranslatePipe, RevealDirective],
  templateUrl: './solution-map.component.html',
  styleUrl: './solution-map.component.scss',
})
export class SolutionMapComponent {
  private readonly content = inject(ContentService);
  private readonly solutions = toSignal(this.content.getSolutions(), { initialValue: [] });
  private readonly brands = toSignal(this.content.getBrands(), { initialValue: [] });

  private readonly pillarDefs = [
    { key: 'observability', brand: 'cloudmon', icon: 'pulse' },
    { key: 'assurance', brand: 'cloudmon-assurance', icon: 'shield' },
    { key: 'security', brand: 'infiltra', icon: 'server' },
  ];

  readonly pillars = computed(() =>
    this.pillarDefs.map((p) => ({
      ...p,
      product: this.brands().find((b) => b.slug === p.brand),
      solutions: this.solutions().filter((s) => s.brand === p.brand),
    }))
  );
}
