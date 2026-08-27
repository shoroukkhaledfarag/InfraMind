import { Component, inject, OnInit } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NavbarComponent, FooterComponent } from '@shared/components';
import { ScrollService } from '@core/services/scroll.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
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
  private isFirstNavigation = true;

  ngOnInit(): void {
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
