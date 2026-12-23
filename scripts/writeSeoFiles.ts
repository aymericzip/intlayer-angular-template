/**
 * Writes the static pages of the locales, `sitemap.xml` and `robots.txt` in
 * `dist/intlayer-angular-21`. Runs after `ng build`, with Node.
 *
 * The webpack browser build outputs one `index.html`, rendered in the browser.
 * It is copied to `<locale>/index.html`, with its `<html lang dir>`, so any
 * static host serves `/fr` without a rewrite, and to `404.html` and
 * `<locale>/404.html`, which hosts serve with status 404.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { generateSitemap, getHTMLTextDir, localeMap } from 'intlayer';
import { getSiteUrl } from './siteUrl.ts';

const browserDirectory = join(
  import.meta.dirname,
  '..',
  'dist',
  'intlayer-angular-21'
);
const siteUrl = getSiteUrl();
const template = await readFile(join(browserDirectory, 'index.html'), 'utf8');

const localePages = localeMap(({ locale, urlPrefix }) => ({
  directory: join(browserDirectory, urlPrefix),
  html: template.replace(
    /<html[^>]*>/,
    `<html lang="${locale}" dir="${getHTMLTextDir(locale)}">`
  ),
}));

for (const { directory, html } of localePages) {
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), html);
  await writeFile(join(directory, '404.html'), html);
}
console.info(`Wrote the pages of ${localePages.length} locales`);

// Every locale URL, each listing its alternates and `x-default`
const sitemap = generateSitemap(
  [{ path: '/', changefreq: 'monthly', priority: 1 }],
  { siteUrl, entryPerLocale: true }
);
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

await writeFile(join(browserDirectory, 'sitemap.xml'), sitemap);
await writeFile(join(browserDirectory, 'robots.txt'), robots);
console.info(`Wrote sitemap.xml and robots.txt for ${siteUrl}`);
