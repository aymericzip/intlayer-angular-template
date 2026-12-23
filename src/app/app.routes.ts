import type { Routes } from '@angular/router';
import { localeMap } from 'intlayer';
import { NotFound } from './components/layout/notFound';
import { Page } from './page';

/**
 * One route per locale, built with `localeMap`: `''` for English (the default
 * locale has no prefix), `fr` and `es` for the others. The page reads its
 * locale from the route data.
 *
 * Any other URL (`/nope`, `/fr/nope`) is the 404 page, in the locale of its
 * prefix, served from the `404.html` files of `scripts/writeSeoFiles.ts`.
 */
export const routes: Routes = [
  ...localeMap(({ locale, urlPrefix }) => ({
    path: urlPrefix.replace(/^\//, ''),
    pathMatch: 'full' as const,
    component: Page,
    data: { locale },
  })),
  { path: '**', component: NotFound },
];
