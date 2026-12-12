import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { of } from 'rxjs';

/**
 * Server (build-time) only: requests like "brands/inframind/i18n/en.json" are served
 * from src/brands on disk, because prerendering runs without a web server.
 */
export const localAssetsInterceptor: HttpInterceptorFn = (req, next) => {
  const match = req.url.match(/^\/?(brands\/.+\.json)$/);
  if (!match) return next(req);
  const body = JSON.parse(readFileSync(join(process.cwd(), 'src', match[1]), 'utf8'));
  return of(new HttpResponse({ status: 200, body }));
};
