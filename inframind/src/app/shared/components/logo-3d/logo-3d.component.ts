import { Component, ElementRef, HostListener, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Tile {
  row: number;
  col: number;
  color: string;
}

interface Dot {
  x: number;
  y: number;
  size: number;
  color: string;
}

/**
 * The InfraMind mark as 3D boxes: a 3x3 diamond of tiles plus the small dots,
 * in the logo's blue → green colours. Tiles float in a wave; the logo tilts toward the pointer.
 */
@Component({
  selector: 'app-logo-3d',
  standalone: true,
  templateUrl: './logo-3d.component.html',
  styleUrl: './logo-3d.component.scss',
  host: { 'aria-hidden': 'true' },
})
export class Logo3dComponent {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /** Pointer tilt in degrees */
  readonly tiltX = signal(0);
  readonly tiltY = signal(0);

  // Grid row/col before the 45° turn: (0,0) ends up at the top, (0,2) right, (2,0) left, (2,2) bottom
  readonly tiles: Tile[] = [
    { row: 0, col: 0, color: '#36a9e8' },
    { row: 0, col: 1, color: '#5cc3a0' },
    { row: 0, col: 2, color: '#7cc242' },
    { row: 1, col: 0, color: '#1f74d4' },
    { row: 1, col: 1, color: '#2a92d2' },
    { row: 1, col: 2, color: '#58b04c' },
    { row: 2, col: 0, color: '#1554b8' },
    { row: 2, col: 1, color: '#1f8a7a' },
    { row: 2, col: 2, color: '#2e9e5b' },
  ];

  // The small dots above and below the diamond, in grid units (tile pitch = 1)
  readonly dots: Dot[] = [
    { x: -1.05, y: -1.05, size: 0.26, color: '#1f74d4' },
    { x: -0.55, y: 0.25, size: 0.3, color: '#36a9e8' },
    { x: 0.25, y: -0.55, size: 0.3, color: '#36a9e8' },
    { x: 2.55, y: 1.75, size: 0.3, color: '#2e9e5b' },
    { x: 1.75, y: 2.55, size: 0.3, color: '#2e9e5b' },
    { x: 3.05, y: 3.05, size: 0.26, color: '#1f8a7a' },
  ];

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (!this.isBrowser) return;
    const rect = (this.el.nativeElement as HTMLElement).getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    this.tiltX.set(Math.round(px * 24));
    this.tiltY.set(Math.round(-py * 18));
  }

  @HostListener('pointerleave')
  onPointerLeave(): void {
    this.tiltX.set(0);
    this.tiltY.set(0);
  }
}
