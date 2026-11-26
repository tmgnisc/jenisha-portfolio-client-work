# Jenisha — Personal Portfolio

Personal portfolio for **Jenisha, SEO & Organic Growth Strategist**, built with
**Next.js (App Router) + TypeScript + Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
# or
npm run build && npm run start
```

## Structure

```
app/
  layout.tsx       <html>, metadata, Inter font, Person JSON-LD, Header + Footer
  page.tsx         the portfolio (hero, about, expertise, work, approach,
                   FAQ, insights, contact) + hash-routed case-study / blog detail
  globals.css      Tailwind layers (preflight off) + the portfolio stylesheet
components/
  Header.tsx       sticky nav
  Footer.tsx       footer with nav + socials
lib/
  site.ts          NAME / ROLE / EMAIL / LINKEDIN — single source of truth
```

## Editing content

- **Contact / socials** — `lib/site.ts` (`EMAIL`, `LINKEDIN`). Used by the
  contact CTA, the footer, and the Person JSON-LD schema.
- **Sections** — the data arrays at the top of `app/page.tsx`
  (`services`, `verticals`, `steps`, `faqs`, `posts`, `agency`).
- **Blog posts & case studies** — clicking an insight opens a client-side detail
  view (`#post-<slug>`). The article bodies and the case-study sections are
  intentionally left as `[placeholders]` to be filled with real content — no
  results are fabricated.

## Tailwind

Tailwind is configured with **preflight disabled** (`tailwind.config.ts`) so its
reset can't override the portfolio's own styles. Utilities/components layers are
available for new UI.

Light/dark theming is automatic via `prefers-color-scheme` (and can be forced
with `data-theme="light|dark"` on `<html>`).
