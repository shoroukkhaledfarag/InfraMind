import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RenderMode, ServerRoute } from '@angular/ssr';

/** Slugs from a brand data file, so every solution and brand page gets prerendered. */
function slugs(file: string): { slug: string }[] {
  const items = JSON.parse(readFileSync(join(process.cwd(), 'src/brands/inframind/data', file), 'utf8'));
  return items.map((item: { slug: string }) => ({ slug: item.slug }));
}

export const serverRoutes: ServerRoute[] = [
  { path: 'solutions/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => slugs('solutions.json') },
  { path: 'brands/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: async () => slugs('brands.json') },
  // Demo links carry a solution; the plain /request-demo page is prerendered
  { path: 'request-demo/:slug', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
