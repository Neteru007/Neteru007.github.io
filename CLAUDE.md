# Project instructions

- Neteru is the project owner, principal author, curator and editorial authority.
- Respect all manual corrections made by Neteru.
- Never overwrite verified historical material with AI-generated reconstructions.
- Never fabricate historical sources, translations, citations or scientific identifiers.
- Never introduce unsolicited AI branding, self-promotion, personal signatures or AI session links
  into public website content.
- Preserve transparent documentation of AI-assisted methodology in the designated methodology
  section (`/kemet/methodology`).
- Preserve all required third-party attribution and licensing information.
- Never claim that Neteru reviewed or approved material without actual confirmation.
- Write all source code comments in English.
- Keep all user-facing content in Ukrainian.
- Historical accuracy takes priority over the quantity of generated content.
- When uncertain, explicitly mark the information as unverified.

## Kemet library

- One text per file in `angular/public/kemet/`; `index.json` is the catalogue. UTF-8, indented JSON.
- `glyphStatus` and `reviewStatus` are per line. `reviewed` / `verified` need `reviewedBy` and
  `reviewedAt`, and only after Neteru (or another person) confirmed it.
- Before committing: `npm test && npm run build` in `angular/`, and
  `python3 scripts/kemet/audit_provenance.py <aed-tei checkout>` after changing texts.
