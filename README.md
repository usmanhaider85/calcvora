# CalcVora — Free Online Everyday Calculators

Production-ready, static-first React + Vite web application for **CalcVora** (`calcvora.com`).

## Features

- **10 Complete Calculators:** Percentage, Age, Date Difference, Time, Profit, Salary, Discount, Tip, Average, and Ratio.
- **Pure Calculation Engines:** Separated from UI in `src/utils/calculations/` and unit-tested with Vitest.
- **PDF Export (`jsPDF`):** Formatted reports with CalcVora branding, inputs, outputs, units/currency, and formulas.
- **International Support:** USD, GBP, CAD, and AUD currency formatting and ISO calendar dates.
- **Technical SEO:** Unique titles, meta descriptions, canonical URLs, Open Graph/Twitter tags, JSON-LD schema, `sitemap.xml`, `robots.txt`, and `noindex` 404 page.
- **Educational Blog:** 14 original guides (10 calculator-supporting articles + 4 general guides).

## Development

```bash
npm install
npm run dev
```

## Testing, Linting & Build

```bash
npm test
npm run lint
npm run build
```

## Deployment

### Cloudflare Pages (Preferred)
Create a **Cloudflare Pages** project (do **not** use Cloudflare Workers `npx wrangler deploy`):
- **Framework preset:** React (Vite)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/`
- **Production branch:** `main`
- **Manual CLI deploy (Pages):** `npx wrangler pages deploy dist --project-name=calcvora`
- Asset caching is preconfigured via `public/_headers`, and all 33 public routes + `404.html` are statically prerendered in `dist/`.

### Netlify
- Preconfigured via `netlify.toml` (`npm run build`, publish `dist`, SPA redirect + asset headers).

### Vercel
- Preconfigured via `vercel.json` (SPA rewrite + asset headers).
