# magic_gallery

Україномовна галерея магічних традицій: бібліотека, теургія, Таро, руни, Human Design та форум.

Website: https://neteru007.github.io/

## Architecture

All sections use one Angular application with lazy feature routes. Editable source is in [`angular/`](angular/README.md). Components have separate TypeScript, HTML and CSS files. Authentication, data requests and state are separated from UI components.

- `angular/src/app/core/` — authentication, configuration, page metadata and redirects from old hash addresses.
- `angular/src/app/layout/` — shared header and footer.
- `angular/src/app/shared/` — reusable UI.
- `angular/src/app/features/` — home, library, articles, theurgy, divination, forum, astrology, guides, Human Design and Belial.
- `angular/src/styles/` — shared tokens and base styles.
- `angular/tests/` — deterministic tests.
- `angular/static/` — files served from the site root as they are: `assets/`, `robots.txt`, Search Console verification.
- `angular/public/` — reviewed catalogue data, fonts and artwork, served under `/catalogues/`.
- `database/forum-schema.sql` — forum schema and access policies.

The repository holds source code only. GitHub Actions builds the site and hands it to GitHub Pages; no generated HTML or JavaScript is committed. Every page is an Angular route written to HTML at build time, so it is readable without JavaScript and by search engines. Email confirmation and password-reset links return to the site root. Build instructions are in [`angular/README.md`](angular/README.md). Historical sources and illustration provenance are in [`angular/SOURCES.md`](angular/SOURCES.md).

## Human Design

`/human-design/` calculates a chart locally from a birth date, exact local time and selected IANA timezone (or a confirmed explicit UTC offset). Place is a report label, not automatic geocoding. No birth data is persisted or sent to an API. The lazy Astronomy Engine dependency computes tropical apparent geocentric positions; Design is solved at 88 degrees of solar arc, not a fixed number of days. The ascending true lunar node is derived from the osculating lunar position/velocity. Near gate/line boundaries, independent implementations can differ.

The Ukrainian report includes a nine-center SVG, Type, Strategy, Authority, Profile, Definition, centers, complete channels, activated gates and both sets of planetary positions. The print button uses the browser print dialog, including Save as PDF; all report sections remain available in print. Human Design is presented as an esoteric reflection system, not a scientifically validated personality model.

## Search visibility

Each route sets its own title, description, canonical URL, Open Graph tags and JSON-LD (`angular/src/app/core/seo/`). The sitemap is generated from the prerendered pages. Submit `https://neteru007.github.io/sitemap.xml` in Google Search Console after verifying site ownership. Indexing and rankings are determined by Google and are not guaranteed.

## Guides

The fifteen Ukrainian guides (`/vidma-kyiv/`, `/tarot-online/`, `/poslugy/` and others) are one component, `angular/src/app/features/guides/`. Their texts are in its `data/` directory; to add a guide, add an entry there. No unverified business address, credentials, prices or reviews are claimed.

`/poslugy/` presents the owner-confirmed theurgy and general magic practice without prices. Contacts are in `angular/src/app/core/config/contacts.ts`. Specific additional services require the owner’s descriptions.
