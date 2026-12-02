# BAOLIN TRADING SDN. BHD. — Corporate Website

**Multi-Category Sourcing & Wholesale Supply** — *One Window. Every Category.*

A static, single-language (English) corporate website for **BAOLIN TRADING SDN. BHD.**
Plain HTML + CSS + one small vanilla-JS file. No build step, no framework, deployable to any
static host.

---

## Structure

```
.
├── index.html              # Homepage — positioning, six supply families, process, contact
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
│   ├── baolin-logo.svg     # Wordmark used in the navbar and footer
│   └── baolin-mark.svg     # Square mark used as the favicon
└── vercel.json             # Static deployment config
```

## Design

| Token | Value | Use |
| --- | --- | --- |
| `--primary` | `#0c3b32` | Deep jade — brand, headers, dark sections |
| `--primary-dark` | `#072520` | Footer, deepest gradients |
| `--accent` | `#e6a13c` | Amber — CTAs, eyebrows, icon accents |
| `--ink` / `--muted` | `#17262c` / `#5c7078` | Body text |
| `--bg` | `#f4f8f6` | Alternating section background |

Icons come from Font Awesome 6.4.0 via CDN. No other third-party runtime assets are loaded.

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
| `info@baolin.com.my` | every page (`mailto:` links, contact card, footer) | the real mailbox |
| `Malaysia` | hero strip, footer contact | full registered office address |
| Company registration / SSM number | not shown yet | add to the footer if required |
| Telephone / WhatsApp | deliberately omitted | add a contact block if wanted |
| Logo SVGs | `images/` | swap in the real artwork (keep the file names, or update the two references) |

Copy that describes capability (six supply families, delivery coverage, response times) is written as
positioning text rather than as verified commitments — review it against what the business can actually
service before publishing.

## Editing content

- **Section copy** — plain text inside the relevant `<section>` of `index.html`.
- **A supply family** — edit the matching category page; its card on the homepage links to it from the
  `<div class="cat-grid">` block.
- **Adding a family** — copy any category page, rename it, then add one card (`<a class="cat-card">`) to
  the homepage grid and one link to the footer's *Supply Families* list.
- **Colours** — change the custom properties at the top of `css/style.css`; the whole site follows.

## Accessibility & performance notes

- Single `<h1>` per page, landmarks (`nav`, `header`, `section`, `footer`), labelled icon-only buttons.
- Motion respects `prefers-reduced-motion`.
- No fonts, images or scripts beyond the two SVG logos and the icon CDN — the pages are lightweight.
