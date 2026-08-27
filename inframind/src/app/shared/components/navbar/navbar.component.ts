import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { BrandService } from '@core/services/brand.service';
import { ContentService } from '@core/services/content.service';
import { NavItem } from '@core/models';
import { LanguageSwitcherComponent } from '../language-switcher/language-switcher.component';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslatePipe, LanguageSwitcherComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  readonly brandService = inject(BrandService);
  private readonly contentService = inject(ContentService);
  private readonly router = inject(Router);

  readonly navItems = toSignal(this.contentService.getNavigation(), { initialValue: [] });
  readonly mobileMenuOpen = signal(false);
  readonly openDropdownId = signal<string | null>(null);

  readonly homeLinkOptions = { exact: true };
  readonly defaultLinkOptions = { exact: false };

  @HostListener('document:click')
  onDocumentClick(): void {
    this.openDropdownId.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenus();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
    if (!this.mobileMenuOpen()) {
      this.openDropdownId.set(null);
    }
  }

  toggleDropdown(id: string, event: Event): void {
    event.stopPropagation();
    this.openDropdownId.update((current) => (current === id ? null : id));
  }

  isGroupActive(item: NavItem): boolean {
    return (
      item.children?.some((child) => child.route && this.router.url.startsWith(child.route)) ?? false
    );
  }

  closeMenus(): void {
    this.mobileMenuOpen.set(false);
    this.openDropdownId.set(null);
  }
}
