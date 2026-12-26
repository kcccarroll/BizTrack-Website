# Design system

The future application can start from `src/styles/tokens.css`.

**Idea.** The platform is the full spectrum. The cool half (blue) means credit repair and the warm half (pink) means business funding. Use the rainbow in large, bold places such as the hero field, logo and band edges. Primary buttons use its deeper version. Keep body text and product screens neutral.

| Token | Use |
|---|---|
| `--credit`, `--funding` | Fields, chart marks, icons. Not for small text |
| `--credit-deep`, `--funding-deep` | Text on white or tint, and fields behind white text |
| `--credit-tint`, `--funding-tint` | Panels and tags |
| `--rainbow`, `--cool`, `--warm` | Large fields and edges. Never behind body text |
| `--rainbow-button` | Primary buttons, safe behind white text |
| `--rainbow-text` | The last words of large headings, through `Tone`. Large text only |
| `--h1` to `--h8` | Icon and rule accents, in spectrum order |
| `--ink`, `--ink-2`, `--ink-3` | Text, secondary text, form borders |
| `--ground-2`, `--wash` | Alternate section, page openings |

The blue and pink pair passes the separation checks for color-blind readers. Always add a label as well.

**Type.** Plus Jakarta Sans for headings, Inter for text. Both are self-hosted under open licenses.

**Reusable parts.** `PageHero`, `Stage` (color field behind a preview), `Mock` (previews), `Blocks` (content sections from data), `Capabilities` (status lists), `FaqList`, `LeadForm`, `CtaBand`, `Go` (text link), `Icon`.

**Previews.** Each `.mock` is a CSS size container, so it adapts to the space it is given. Every preview is captioned as illustrative and read by screen readers as one labeled image. Use sample names, never real companies or implied results.

**Copy.** Plain and specific. Write for the business owner. Never promise score increases, deletions, approvals or legal compliance.

**Page rhythm.** No dark backgrounds. Openings use `.wash` (pale rainbow), sections are white or pale, and `.bright` (full color) is for the feature cards and the closing banner. Section headings are centered and two-tone.

**Tabs and highlights.** The tabs in the single top bar are `tabs` in `src/data/nav.ts`. The homepage showcase is `src/components/Showcase.astro`. The tour page holds one video: set `tourVideo` in `src/config/site.ts`. Highlight cards come from `src/data/highlights.ts` and appear on `/features/` and each feature page.

**Look.** Shared with the Bolt Funding site: soft glow backgrounds (`--wash`), rounded white cards, dotted tint cards (`--dots`), pill buttons, thick underlines under key heading words (`.hue`), green check circles (`.ticks`) and 3D icon tiles (`Tile.astro`). `.btn.fill` is for the one main action on a screen.
