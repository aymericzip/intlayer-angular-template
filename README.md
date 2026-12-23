# Intlayer showcase · Angular 21 with webpack

Every Intlayer feature in one Angular 21 page (one card per feature, 19
locales), with `angular-intlayer`. Guide:
[Intlayer with Angular](https://intlayer.org/doc/environment/angular).

## Stack

- Angular 21.2 (standalone components, signals) built with webpack through
  `@angular-builders/custom-webpack` 21, RxJS 7.8, TypeScript 5.9
- Angular CLI 21.2; the scripts run TypeScript files with Node, so use Node
  `>=22.18`
- Tailwind CSS 4 (PostCSS), Shiki 4
- Intlayer: `angular-intlayer`, `@intlayer/db` and `@intlayer/analytics`
- Compat adapters card: `@intlayer/ngx-translate` (the API of
  `@ngx-translate/core`)

## Commands

```sh
bun run dev           # ng serve on http://localhost:4200
bun run build         # ng build, then one page per locale, sitemap.xml and robots.txt
bun run preview       # node scripts/serve.ts: the build on http://localhost:4200
bun run start         # the same server on 4009 behind `intlayer live` on http://localhost:3009
bun run start:editor  # ng serve with the visual editor (http://localhost:8000)
bun run watch         # ng build --watch, development configuration
bun run db:push       # push the Intlayer Database tables
bun run db:seed       # create the demo blog posts
```

## Environment

| Variable                                       | Used for                                                                                                                                                                      |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NG_APP_SITE_URL`                              | Public origin, read at build time by `webpack.config.ts` and `scripts/writeSeoFiles.ts`: canonical, `hreflang`, Open Graph, sitemap, robots. Default `http://localhost:4200` |
| `INTLAYER_CLIENT_ID`, `INTLAYER_CLIENT_SECRET` | Project access key: visual editor, Live Content, analytics, database. Each card explains what to do without it                                                                |
| `OPENAI_API_KEY`                               | `ai` block of `intlayer.config.ts` (AI commands of the CLI)                                                                                                                   |

## Intlayer setup

- `angular.json`: the `build` and `serve` targets use the
  `@angular-builders/custom-webpack` builders, which load `webpack.config.ts`.
- `webpack.config.ts`: `mergeConfig()` of `angular-intlayer/webpack` adds the
  Intlayer plugin. Content declarations are built with the app and rebuilt
  while `ng serve` runs.
- `src/app/app.config.ts`: `provideIntlayer()` next to `provideRouter`.
- `useIntlayer('showcase')` returns a `Signal`: read `content().title` in
  templates.
- `tsconfig.json` includes `.intlayer/types/*.ts`, the generated types, and
  `.gitignore` ignores `.intlayer`.

## How it is built

| Concern            | Where                                                                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Locale routes      | `src/app/app.routes.ts`: one route per locale from `localeMap`, its locale in `data`; `**` is the 404 page                                                           |
| Page               | `src/app/page.ts` follows the route's locale, kept mounted across locales by `ShowcaseRouteReuseStrategy`, then one `@defer` block per card from `src/app/features/` |
| Localized `<head>` | `src/app/utils/injectShowcaseHead.ts`: `Title`, `Meta` and `<html lang dir>` in an `effect`                                                                          |
| Static pages       | `scripts/writeSeoFiles.ts`, after `ng build`: `<locale>/index.html`, `404.html`, sitemap and robots, in `dist/intlayer-angular-21`                                   |
| Code tabs          | `?raw` imports, through `scripts/rawSourceLoader.cjs`, added in `webpack.config.ts`                                                                                  |
| Compat adapters    | `src/app/features/compat/`: the `translate` pipe, `TranslateService.instant()` and `translateSlots` of `@intlayer/ngx-translate`                                     |

The webpack browser build renders in the browser only. For pre-rendered pages,
use the `angular-intlayer:application` builder, as in
[intlayer-angular-22-template](https://github.com/aymericzip/intlayer-angular-22-template).

Pitfalls:

- Markdown and HTML nodes render through `[innerHTML]`: the sanitizer drops
  custom tags (`<Callout>`, `<Badge>`) and keeps their text, so these cards
  have no provider mode.
- `useIntlayer(key, selector)` reads its selector once: one call per variant,
  or `runInInjectionContext` in a `computed`.
- A component input named `id` lands on the host element too: the card
  takes `cardId`.
- `Meta.updateTag` keeps one tag per `property`: the 18
  `og:locale:alternate` tags are updated by position.
- A locale switch uses `navigateByUrl(url, { scroll: 'manual' })`
  (`components/layout/localeSwitch.ts`) to keep the scroll position.
