// Writes public/sitemap.xml from the routes and the brand data, so new solutions or brands
// appear automatically. Runs before every build (see "prebuild" in package.json).
import { readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.inframindtech.net';
const data = (file) => JSON.parse(readFileSync(new URL(`../src/brands/inframind/data/${file}`, import.meta.url)));

const paths = [
  '/',
  '/about',
  '/solutions',
  ...data('solutions.json').map((s) => `/solutions/${s.slug}`),
  '/industries',
  '/brands',
  ...data('brands.json').map((b) => `/brands/${b.slug}`),
  '/services',
  '/partner',
  '/request-demo',
  '/contact',
];

const today = new Date().toISOString().slice(0, 10);
const entry = (path) => {
  const en = SITE + path;
  const ar = `${en}?lang=ar`;
  return `  <url>
    <loc>${en}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
  </url>`;
};

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.map(entry).join('\n')}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml: ${paths.length} pages`);

