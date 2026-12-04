# BAOLIN TRADING SDN BHD — Corporate Website

**Multi-Category Sourcing & Wholesale Supply** — *One Window. Every Category.*

A static, single-language (English) corporate website for **BAOLIN TRADING SDN BHD**
Plain HTML + CSS + one small vanilla-JS file. No build step, no framework, deployable to any
static host.

**Positioning: goods trading first.** The site is built around trading and wholesale supply
(six product families, `industrial.html` … `merchandise.html`) — that is the headline, the hero,
the nav, the stats and the entire body copy.

Construction project contracting is a **secondary line** and is deliberately kept light:

- one compact band on the homepage (`#contracting` in `index.html`), not a full section;
- one short page (`contracting.html`) with a scope list and an email route;
- no nav entry — reachable from the homepage band and the footer link only.

If the balance ever needs to change, widen the band in `index.html` and add a `.nav-link` back;
the styling for both is already in `css/style.css`.

---

## Structure

```
.
├── index.html              # Homepage — positioning, six supply families, process, contact
├── contracting.html        # Secondary line: construction contracting (kept brief)
├── industrial.html         # Supply family: Industrial & MRO
├── construction.html       # Supply family: Building & Construction
├── electrical.html         # Supply family: Electrical & Lighting
├── packaging.html          # Supply family: Packaging & Consumables
├── safety.html             # Supply family: Safety & PPE
├── merchandise.html        # Supply family: General Merchandise
├── css/
│   └── style.css           # Design system, layout and responsive rules
├── js/
│   └── script.js           # Navbar, mobile menu, smooth scroll, reveal-on-scroll, back-to-top
├── images/
│   ├── logo-horizontal-color.png   # Navbar logo (light backgrounds)
│   ├── logo-horizontal-white.png   # Footer logo (dark backgrounds)
│   ├── favicon.ico                 # 16–256 px favicon set
│   ├── apple-touch-icon.png        # 180×180 touch icon
│   └── og-image.png                # 1200×450 social share image
├── BAOLIN_Brand_Kit/       # Source brand kit (reference, not used at runtime)
└── vercel.json             # Static deployment config
```

Image derivatives in `images/` are downscaled from `BAOLIN_Brand_Kit` with high-quality
bicubic resampling, so the site ships ~280 KB of imagery instead of the full-resolution kit.

## Design system

Extracted from the brand kit's blue/orange tri-loop identity:

| Token | Value | Use |
| --- | --- | --- |
| `--navy` | `#00245b` | Primary brand, headings, dark sections |
| `--navy-deep` | `#001634` | Hero and footer deep end |
| `--sky` | `#009efe` | Secondary accent, highlights, hover states |
| `--orange` | `#f97e08` | Calls to action, eyebrows, active markers |
| `--ink` / `--muted` | `#0b1b33` / `#57687f` | Body and secondary text |
| `--bg` | `#f5f8fd` | Alternating light sections |
| `--grad-brand` | sky → orange | Brand stripe, card accents, footer rule |

Signature details: a fixed 3 px sky-to-orange stripe above the navbar (an echo of the tri-loop
mark), a gradient underline on the active nav item, and dark navy sections that carry the
process and hero content. Icons come from Font Awesome 6.4.0 via CDN — the only third-party
runtime asset.

## Local preview

```bash
python -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Deployment

Point a static host (Vercel, Netlify, GitHub Pages, S3 + CloudFront) at the repository root.
`vercel.json` is included for Vercel — import this repo and deploy, no settings needed.

---

## Placeholders to replace before going live

These values were not supplied and are currently generic — search and replace across the site:

| Placeholder | Where | Replace with |
| --- | --- | --- |
| `Malaysia` | hero strip, footer contact | full registered office address |
| Company registration / SSM number | not shown yet | add to the footer if required |
| Telephone / WhatsApp | deliberately omitted | add a contact block if wanted |

Contact is settled on `support@baolin.com.my` — the single `mailto:` target on every page, carrying a
per-page subject line so enquiries arrive already sorted.

Contracting copy is kept general on purpose (fit-out, renovation, light building work). If the
company holds a CIDB grade, PKK class or equivalent, add it to `contracting.html`; if it does not
contract a scope in-house, remove that line from the "What we take on" list rather than leave the
claim standing.

Copy that describes capability (six supply families, delivery coverage, response times) is written as
positioning text rather than as verified commitments — review it against what the business can actually
service before publishing.

The brand kit contains PNG rasters only (no SVG/AI vector master), per its own README. If a vector
master becomes available, replace the files in `images/` — keep the file names and nothing else changes.

## Editing content

- **Section copy** — plain text inside the relevant `<section>` of `index.html`.
- **A supply family** — edit the matching category page; its card on the homepage links to it from the
  `<div class="cat-grid">` block.
- **Adding a family** — copy any category page, rename it, then add one card (`<a class="cat-card">`) to
  the homepage grid and one link to the footer's *Supply Families* list.
- **Contracting scope** — the "What we take on" list lives in `contracting.html`; add or remove an
  `<li>` there. The homepage summary cards sit in `<section id="contracting">` in `index.html`.
- **Colours** — change the custom properties at the top of `css/style.css`; the whole site follows.

## Accessibility & performance notes

- Single `<h1>` per page, landmarks (`nav`, `header`, `section`, `footer`), labelled icon-only buttons.
- Motion respects `prefers-reduced-motion`.
- Logo images carry explicit `width`/`height` to avoid layout shift; imagery totals under 300 KB.
