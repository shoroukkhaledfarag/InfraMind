import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter } from 'rxjs';
import { NavbarComponent, FooterComponent } from '@shared/components';
import { ScrollService } from '@core/services/scroll.service';
import { SeoService } from '@core/services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, TranslatePipe],
  templateUrl: './app.component.html',
  styles: `
    .app-main {
      min-height: calc(100vh - 64px - 300px);
    }
  `,
})
export class AppComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly scrollService = inject(ScrollService);
  private readonly seo = inject(SeoService);
  private isFirstNavigation = true;

  /** Moves keyboard focus to the page content (the hash link alone would change the route) */
  skipToMain(event: Event): void {
    event.preventDefault();
    document.getElementById('main')?.focus();
  }

  ngOnInit(): void {
    this.seo.init();

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        if (this.isFirstNavigation) {
          this.isFirstNavigation = false;
          return;
        }

        this.scrollService.scrollToTop();
      });
  }
}
