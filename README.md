# Credit repair and business funding CRM: public website

The marketing site for the CRM platform. Static, built with [Astro](https://astro.build). It contains no application code: the future app lives elsewhere and is reached through `site.appUrl`.

Pushing to `main` builds the site and posts it to GitHub Pages (`.github/workflows/pages.yml`).

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies (Node 22 or later) |
| `npm run dev` | Local site with live reload |
| `npm run build` | Build to `dist/` |
| `npm test` | Check the build: links, titles, descriptions, headings, structured data |
| `npm run check` | Type check |

Settings are listed in `.env.example`.

## Where to change things

| To change | Edit |
|---|---|
| Name, contact details, app address, launch switch | `src/config/site.ts` |
| Colors, fonts, spacing | `src/styles/tokens.css` |
| Logo and favicon | `src/components/Logo.astro`, `public/favicon*`, `apple-touch-icon.png` |
| What the site says is available or planned | `src/data/capabilities.ts` |
| Feature, solution and FAQ copy | `src/data/features.ts`, `solutions.ts`, `faqs.ts` |
| Tab row, product tabs, highlight cards | `src/data/nav.ts`, `screens.ts`, `highlights.ts` |
| Plans and prices | `src/data/pricing.ts`, then `pricingPublished` in `site.ts` |
| Blog posts | `src/content/blog/*.md` |
| Product previews | `src/components/mocks/` |
| Social sharing image | `public/social-card.png` (contains the working name) |

## Before launch

`site.launchReady` is `false`, so every page is `noindex` and `robots.txt` blocks crawlers.

## Documents

- [Sitemap](docs/sitemap.md)
- [Design system](docs/design-system.md)
- [Forms and CRM hand-off](docs/forms.md)
