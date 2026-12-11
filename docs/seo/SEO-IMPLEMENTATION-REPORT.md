# CalcVora — SEO Implementation & Backlink Acquisition Report

## 1. Phase Status Summary

| Phase | Scope | Status | Notes |
|---|---|---|---|
| Phase 1 | Project & `calculators.md` Inspection | **COMPLETED** | Validated 100 unique keywords across 10 categories (0 duplicates). |
| Phase 2 | Keyword Mapping (`docs/seo/keyword-mapping.md`, `src/seo/keywordMap.js`) | **COMPLETED** | All 100 keywords mapped (1 primary + 9 secondary per calculator). |
| Phase 3 | On-Page SEO & Missing Modes | **COMPLETED** | Added `% Difference`, `Net Profit`, optional user-entered `Est. Deduction %`, `Original Price`, `Tip with Tax`, `Weighted Average`, `Divide Quantity`, and `3-Number Ratio` + natural keyword integration. |
| Phase 4 | Optimize 10 Calculator Pages | **COMPLETED** | Breadcrumbs, single H1, intro, calculator, results explanation, formula, worked examples, how-to-use, FAQs, related tools. |
| Phase 5 | Blog SEO | **COMPLETED** | 14 articles with unique metadata, `Article` JSON-LD, breadcrumbs, TOC, and calculator cross-links. |
| Phase 6 | Technical SEO & Vite Prerendering | **COMPLETED** | `sitemap.xml`, `robots.txt`, canonical tags, OG/Twitter, JSON-LD, and `scripts/prerender-seo.mjs` generating 33 static HTML routes in `dist/`. |
| Phase 7 | Internal Linking (`docs/seo/internal-linking-plan.md`) | **COMPLETED** | Hub-and-spoke, calculator cross-links, blog ↔ calculator links, breadcrumbs, footer, HTML sitemap. |
| Phase 8–9 | 100 Backlink Prospects & Outreach Plan | **COMPLETED** | 100 real prospects in `docs/seo/backlink-prospects.csv` + `docs/seo/backlink-outreach-plan.md`. **0 live backlinks acquired** (outreach not yet sent). |
| Phase 10 | International SEO | **COMPLETED** | USD, GBP, CAD, AUD formatting; ISO dates; honest salary tax disclaimer. |
| Phase 11 | SEO QA & Tests | **COMPLETED** | 27/27 tests passed, ESLint 0 errors/warnings, production build + 33-route prerender succeeded. |

---

## 2. Calculator SEO Metadata, H1 & Canonical URLs (10/10)

| Calculator | Primary Keyword | H1 | SEO Title | Meta Description | Canonical URL |
|---|---|---|---|---|---|
| Percentage | `percentage calculator` | Percentage Calculator | Percentage Calculator — Calculate Percent, Change & Difference | Free online percentage calculator to find X% of Y, percentage increase or decrease, percentage change, and percentage difference with step-by-step solutions and PDF export. | `https://calcvora.com/percentage-calculator` |
| Age | `age calculator` | Age Calculator | Age Calculator — Exact Age in Years, Months & Days Online | Free age calculator by date of birth. Find how old you are in years, months, weeks, and days, or calculate exact age between two dates with leap-year accuracy. | `https://calcvora.com/age-calculator` |
| Date Difference | `date difference calculator` | Date Difference Calculator | Date Difference Calculator — Days & Working Days Between Dates | Free date difference calculator to count days, weeks, months, years, and working days between two dates, or find how many days until a future date. | `https://calcvora.com/date-difference-calculator` |
| Time | `time calculator` | Time Calculator | Time Calculator — Add, Subtract & Calculate Elapsed Time | Free online time calculator to add or subtract hours and minutes, find hours between two times, calculate elapsed time, and convert minutes to hours. | `https://calcvora.com/time-calculator` |
| Profit | `profit calculator` | Profit Calculator | Profit Calculator — Gross Profit, Net Profit & Margin Online | Free business profit calculator for gross profit, net profit, profit percentage, markup, and profit per unit from cost and selling price in USD, GBP, CAD, and AUD. | `https://calcvora.com/profit-calculator` |
| Salary | `salary calculator` | Salary Calculator | Salary Calculator — Hourly, Monthly & Annual Pay Converter | Free online salary calculator to convert hourly, weekly, monthly, and annual gross pay in USD, GBP, CAD, or AUD, with optional custom deduction estimates. | `https://calcvora.com/salary-calculator` |
| Discount | `discount calculator` | Discount Calculator | Discount Calculator — Sale Price, Double Discount & Original Price | Free percentage discount calculator to find sale price, double discount savings, price after discount, or original price before discount in USD, GBP, CAD, and AUD. | `https://calcvora.com/discount-calculator` |
| Tip | `tip calculator` | Tip Calculator | Tip Calculator — Restaurant Tip, Tax & Bill Split Online | Free restaurant tip calculator with optional tax and bill splitting. Instantly compute 15%, 18%, or 20% tips and tip per person in USD, GBP, CAD, and AUD. | `https://calcvora.com/tip-calculator` |
| Average | `average calculator` | Average Calculator | Average Calculator — Mean, Weighted Average & Steps Online | Free average calculator with steps. Compute arithmetic mean, weighted average, median, mode, range, and average grades or percentages from any list of numbers. | `https://calcvora.com/average-calculator` |
| Ratio | `ratio calculator` | Ratio Calculator | Ratio Calculator — Simplify, Solve Proportions & Divide Ratios | Free online ratio calculator and simplifier. Simplify 2- or 3-number ratios, convert ratios to fractions and percentages, solve proportions, and divide quantities. | `https://calcvora.com/ratio-calculator` |

---

## 3. All 100 Keywords Mapped

Full table with intent, placement, and functionality support is recorded in `docs/seo/keyword-mapping.md` and `src/seo/keywordMap.js`:
- **1–10 (`/percentage-calculator`):** `percentage calculator` (primary), `percent calculator`, `calculate percentage`, `percentage of a number calculator`, `what is X percent of Y calculator`, `percentage increase calculator`, `percentage decrease calculator`, `percentage change calculator`, `percentage difference calculator`, `how to calculate percentage of a number`
- **11–20 (`/age-calculator`):** `age calculator` (primary), `calculate age`, `how old am I calculator`, `age calculator by date of birth`, `exact age calculator`, `age in years months and days calculator`, `calculate age from birthday`, `age calculator between two dates`, `age in days calculator`, `age in months calculator`
- **21–30 (`/date-difference-calculator`):** `date difference calculator` (primary), `days between dates calculator`, `how many days between two dates`, `date duration calculator`, `calculate days between dates`, `weeks between two dates calculator`, `months between two dates calculator`, `years between two dates calculator`, `working days between two dates calculator`, `how many days until a date calculator`
- **31–40 (`/time-calculator`):** `time calculator` (primary), `add time calculator`, `subtract time calculator`, `hours and minutes calculator`, `hours between two times calculator`, `calculate elapsed time`, `time duration calculator`, `add hours and minutes calculator`, `subtract hours and minutes calculator`, `minutes to hours calculator`
- **41–50 (`/profit-calculator`):** `profit calculator` (primary), `calculate profit`, `profit percentage calculator`, `gross profit calculator`, `net profit calculator`, `selling price calculator`, `cost price and selling price calculator`, `profit per unit calculator`, `business profit calculator`, `how to calculate profit`
- **51–60 (`/salary-calculator`):** `salary calculator` (primary), `take home pay calculator`, `salary after tax calculator`, `annual salary to hourly calculator`, `hourly to annual salary calculator`, `monthly salary calculator`, `weekly salary to annual calculator`, `salary per hour calculator`, `gross salary calculator`, `net salary calculator`
- **61–70 (`/discount-calculator`):** `discount calculator` (primary), `percentage discount calculator`, `sale price calculator`, `price after discount calculator`, `discount percentage calculator`, `original price before discount calculator`, `calculate discount amount`, `20 percent off calculator`, `double discount calculator`, `how much will I save with a discount`
- **71–80 (`/tip-calculator`):** `tip calculator` (primary), `restaurant tip calculator`, `tip calculator with tax`, `split tip calculator`, `tip per person calculator`, `15 percent tip calculator`, `18 percent tip calculator`, `20 percent tip calculator`, `tip and bill split calculator`, `how much should I tip calculator`
- **81–90 (`/average-calculator`):** `average calculator` (primary), `mean calculator`, `calculate average`, `average of numbers calculator`, `weighted average calculator`, `arithmetic mean calculator`, `average percentage calculator`, `average grade calculator`, `average calculator with steps`, `how to calculate average`
- **91–100 (`/ratio-calculator`):** `ratio calculator` (primary), `ratio simplifier`, `simplify ratios calculator`, `equivalent ratio calculator`, `ratio to fraction calculator`, `ratio to percentage calculator`, `divide a quantity in a ratio calculator`, `proportion calculator`, `ratio calculator with three numbers`, `how to solve ratios`

---

## 4. Technical SEO, Backlinks & QA Verification

- **Sitemap (`public/sitemap.xml`):** Valid XML containing 30 public URLs (homepage, directory, 10 calculators, blog index, 14 blog articles, 6 static/legal pages).
- **Robots (`public/robots.txt`):** Allows crawling (`Allow: /`) and points to `https://calcvora.com/sitemap.xml`.
- **Static SEO Prerendering (`scripts/prerender-seo.mjs`):** Generates 33 route-specific HTML files in `dist/` with unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, Open Graph, Twitter cards, JSON-LD, and `<h1>` semantic fallback.
- **Backlink Prospects (`docs/seo/backlink-prospects.csv`):** 100 real, relevant websites compiled with outreach plan (`docs/seo/backlink-outreach-plan.md`). **Actual acquired backlinks: 0** (all 100 prospects are `Not contacted`).
- **Automated Tests (`npm test`):** 3 test files, **27/27 tests passed** (`calculations.test.js`, `pdfExport.test.js`, `seo.test.js`).
- **Lint (`npm run lint`):** **0 errors, 0 warnings**.
- **Production Build (`npm run build`):** Succeeded in 12.38s + 33 prerendered SEO HTML routes.
- **Remaining Issue:** Country-specific statutory income tax brackets for `salary after tax` are intentionally not implemented; the calculator provides gross conversions plus an optional user-entered effective deduction percentage with a clear disclaimer.
