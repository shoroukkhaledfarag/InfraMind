import { Component, Input, signal, computed, OnInit, OnDestroy, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
})
export class CarouselComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private autoplayTimer?: ReturnType<typeof setInterval>;

  @Input() items: unknown[] = [];
  @Input() showControls = true;
  @Input() showIndicators = true;
  @Input() autoplay = false;
  @Input() autoplayInterval = 5000;
  @Input() ariaLabelKey = 'common.carousel';

  readonly currentIndex = signal(0);

  readonly trackTransform = computed(
    () => `translateX(-${this.currentIndex() * 100}%)`
  );

  ngOnInit(): void {
    if (this.autoplay && isPlatformBrowser(this.platformId)) {
      this.startAutoplay();
    }
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  getItemLabel(item: unknown): string {
    if (typeof item === 'string') return item;
    if (item && typeof item === 'object' && 'label' in item) {
      return String((item as { label: string }).label);
    }
    return '';
  }

  next(): void {
    if (!this.items.length) return;
    const next = (this.currentIndex() + 1) % this.items.length;
    this.currentIndex.set(next);
  }

  prev(): void {
    if (!this.items.length) return;
    const prev = (this.currentIndex() - 1 + this.items.length) % this.items.length;
    this.currentIndex.set(prev);
  }

  goTo(index: number): void {
    this.currentIndex.set(index);
  }

  trackByFn(index: number): number {
    return index;
  }

  private startAutoplay(): void {
    this.autoplayTimer = setInterval(() => this.next(), this.autoplayInterval);
  }

  private stopAutoplay(): void {
    if (this.autoplayTimer) {
      clearInterval(this.autoplayTimer);
    }
  }
}
