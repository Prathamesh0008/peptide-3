# AGENTS.md — Marin Folio (`02-prime-peptide`)

- Standalone Next.js `16.5.3` / React `19.3.1` / TypeScript `5.9.3` / Tailwind `4.3.5` / GSAP `3.15.1` app on port `3002`.
- Namespaced cookies: `marin_folio_session`; localStorage: `marin_folio_v1_*`; database: `./data/marin-folio.sqlite`.
- Never import from sibling apps. Keep sample PDFs watermarked and off-catalogue requests persisted in SQLite.
- Verify with `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd test`, and `npm.cmd run build`.
