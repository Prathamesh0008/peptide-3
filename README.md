# Marin Folio — Standalone Research Library & Storefront (Port 3002)

Independent Next.js App Router storefront styled as a porcelain, deep-marine and sage research monograph index.

## Commands (Windows PowerShell)

```powershell
npm.cmd ci
npm.cmd run setup
npm.cmd run create-admin
npm.cmd run dev        # http://127.0.0.1:3002
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd start      # http://127.0.0.1:3002
```

## Editing Guide

- Brand name, nav, footer, notice gate, pricing & feature flags: `src/config/site.ts`
- Colours & typography variables: `src/app/globals.css`, fonts (`Newsreader`, `Source Sans 3`, `IBM Plex Mono`) in `src/app/layout.tsx`
- Research topics, standards, journal, FAQs & drafts: `src/content/site-content.ts`
- Plates & brand marks: `scripts/generate-assets.ts` → `public/images/`, `public/brand/`
- GSAP topic reveal timing: `src/lib/motion/index.ts`, `src/features/home/TopicIndexSection.tsx`
- Seed data: `src/server/seed-data.ts`; live edits in `/admin` (`data/marin-folio.sqlite`)
- Provider adapters: `src/server/providers/`
