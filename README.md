# Flow Digital Lab

Website of **Flow Digital Lab**, a Digital Creative & Technology Studio ([flowdigitallab.it](https://flowdigitallab.it)).

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · next-intl (it default, en) · next-themes · MDX blog · Resend (contact form). Plain CSS, no UI framework.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Design system

Monochrome, high contrast, no gradients/glass/shadows.

- `src/styles/design-tokens.css` — the only source of colour, type, spacing, radius and motion tokens (light + `[data-theme="dark"]`).
- `src/styles/base.css` — reset, typography, focus, layout primitives.
- `src/styles/ui.css` — Button, Card, Label, Section, theme toggle.
- `src/styles/site.css` — header, full-screen menu, sections, pages, form, footer.
- `src/styles/content.css` — blog and legal pages.
- `src/components/ui/` — React primitives (`Button`, `Card`, `Label`, `Section`, `PageHeader`).
- `src/components/brand/` — `Logo` (horizontal / vertical / symbol, `currentColor`), `FlowMark` (hero), `logo-geometry.ts` (official geometry; do not redraw).
- `public/brand/` — logo SVGs, positive (`#0F172A`) and negative (`#FFFFFF`).

Fonts (next/font): Space Grotesk (display), Inter (body), JetBrains Mono (labels).

## Routes (localized pathnames, `src/i18n/routing.ts`)

| Key | it | en |
|---|---|---|
| `/` | `/it` | `/en` |
| `/services`, `/services/[slug]` | `/it/servizi`, `/it/servizi/…` | `/en/services`, `/en/services/…` |
| `/projects` | `/it/progetti` | `/en/projects` |
| `/about` | `/it/chi-siamo` | `/en/about` |
| `/contact` | `/it/contatti` | `/en/contact` |
| `/blog`, `/privacy`, `/cookie`, `/terms` | same | same |

Service slugs: `branding`, `web-design`, `development`, `software`, `ai`. Copy lives in `messages/{it,en}.json`.

## Content rules

- No invented projects, clients, testimonials or metrics. Add real work to `src/content/projects.ts` and it appears on the home page and `/projects`.
- Contact details come from `src/lib/seo.ts`.

## Contact form

`POST /api/contact` validates with the shared zod schema (`src/lib/contact-schema.ts`), applies a honeypot, a minimum fill time and a per-IP rate limit (in-memory, best effort on serverless), then sends through Resend. It returns an error, never a fake success, if Resend is not configured or rejects the message.

Environment (see `.env.example`): `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`.
