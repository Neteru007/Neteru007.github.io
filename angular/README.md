# magic_gallery — Angular application

The complete website uses Angular standalone components and lazy feature routes. TypeScript owns state and behavior; each component has its own `.component.html` template and `.component.css` stylesheet. Nothing generated is stored in the repository.

## Source ownership

| Directory | Responsibility |
| --- | --- |
| `src/app/core/auth/` | Supabase session lifecycle, registration, confirmation and password recovery |
| `src/app/core/config/` | Public browser configuration; no secret/service-role keys |
| `src/app/core/routing/` | Redirects from old hash addresses and auth callbacks |
| `src/app/core/seo/` | Title, description, canonical URL and structured data of every route |
| `src/app/layout/` | Shared header, mobile navigation and footer |
| `src/app/shared/` | Reusable native dialog and site-wide not-found page |
| `src/app/features/home/` | Home page content |
| `src/app/features/library/` | Library filters, data and reusable article card |
| `src/app/features/articles/` | Article content and detail page |
| `src/app/features/theurgy/` | Catalogues, detail views, catalogue data service and shared catalogue components |
| `src/app/features/divination/` | Tarot and rune components, deck data and pure random-selection algorithms |
| `src/app/features/human-design/` | Birth-time conversion, astronomical/domain calculations, original Ukrainian texts, bodygraph and print report components |
| `src/app/features/forum/` | Topic list, thread, auth/account dialogs, composer, moderation, typed data service and feature state |
| `src/app/features/belial/` | Interactive page, reply data and pure button-position algorithm |
| `src/app/features/guides/` | One component for all search guides; texts in `data/` |
| `src/app/features/occult-astrology/` | Entry page of the three calculators |
| `src/app/features/natal-chart/` | Chart, reading, forecasts (`domain/`), birth-place map |
| `src/app/features/planetary-calendar/` | Planetary hours, positions, Moon and search |
| `src/styles/` | Site tokens, base typography/reset and shared utilities only |
| `public/data/`, `public/artwork/` | Reviewed catalogue data and attributed source images |
| `static/` | Files served from the site root |
| `tests/` | Deterministic tests for selection, coordinates, ban expiry, old addresses, forecasts, guides and auth callback ordering |
| `scripts/` | Data validation, architecture checks, versioning, completing and checking the built site |

The root `app.component` contains only the shared layout, route outlet and navigation/error state. Feature routes load asynchronously. Views use `OnPush` and signals; database calls live in services. Components never render pages by assigning `innerHTML` or installing global DOM event handlers.

## Routes

Ordinary addresses with a trailing slash, for example `/kemet/isis/`, `/demonology/68/`, `/natal-chart/`. The list is in `src/app/app.routes.ts` and the `*.routes.ts` files of the features. Addresses of the previous version (`/#/natal-chart`) are redirected by `core/routing/legacy-url.ts`.

`app.routes.server.ts` decides how a page is published. By default it is prerendered to HTML at build time. The forum, the demonology quiz and badges depend on the visitor, so they are rendered in the browser; individual forum topics and badges open through `404.html`, which GitHub Pages serves with status 404.

A new page needs a route with `title` and `data.description`; it then appears in the sitemap by itself. Code that runs during prerendering has no `window`, `localStorage` or visitor's clock: use `afterNextRender` as the planetary calendar does.

Email callback tokens are consumed by Supabase **before** the visitor is redirected. Confirmation and password-reset links return to the site root. Sessions use the same Supabase project and SDK storage as the previous site.

## Data and authorization

The two JSON catalogues contain 72 records each. Data is checked at runtime and cached within the current application. Build-generated SHA-256 version suffixes invalidate browser data caches when reviewed content changes. Image/source provenance is documented in `SOURCES.md`.

The forum keeps its existing database schema and row-level security policies. UI checks are convenience only: Supabase RLS remains the authority for ownership, moderation and bans. No schema or admin-role migration is performed by this frontend refactor. Public configuration contains a publishable key, never a service-role key.

Tarot uses unbiased bounded Web Crypto randomness and a Fisher–Yates shuffle, taking three distinct cards. Runes draw independently on each click. User questions remain local. Forum reads are paginated; stale topic searches are aborted, form submissions disable duplicate actions, and component subscriptions/timers are disposed when views close.

## Development and validation

Use Node 24 and the committed npm lockfile.

```sh
npm ci
npm start               # development server
npm run check:structure
npm run check:data
npm test                # one test downloads ephemeris files
npm run format:check
npm run build           # the finished site is in dist/site/browser
npm run check:site
```

`npm run build` prerenders the pages, then `scripts/finalize-site.mjs` adds the client-only pages, `404.html`, the sitemap and licence notices. `npm run check:site` checks metadata, internal links and the sitemap of the result.

The `Site` workflow runs the same commands for every pull request and publishes `main`. It requires **Settings > Pages > Source: GitHub Actions**.

## Verification boundary

The refactor is covered by production compilation, deterministic algorithm/URL tests, data/architecture checks and staged dependency checks. Browser visual checks and a complete real email/login/moderation walkthrough require an available supported browser environment; they are not implied by a successful build.

## UI frameworks and light theme

Bootstrap 5.3.8 and Angular Material/CDK 22.2.4 are installed with pinned versions, compatible with Angular 22.2.3. Global styles load Bootstrap CSS modules, the Material 3 light theme, then site styles. `src/styles/bootstrap.scss` selects grid, responsive utilities, native forms, buttons, tables and alerts without Reboot or Bootstrap DOM plugins. Angular continues to own interactions. `src/styles/material-theme.scss` uses the current `mat.theme`/`mat.theme-overrides` APIs with the user-requested soft pink palette. Legacy site tokens alias Material system tokens, so custom components share the same colors. The v17 theming guide is historical; no Angular downgrade or mixed-major packages are used.

Human Design inputs/buttons, report print action, library filters/search and catalogue filters use actual Angular Material components. Human Design field layout uses the Bootstrap responsive grid. Native date/time controls and timezone datalist remain available, with labels supplied by `mat-form-field`. No Google Fonts or CSS/JS CDN is needed. Both frameworks are bundled locally; Bootstrap's MIT notice is served under `catalogues/licenses/bootstrap.txt`.
