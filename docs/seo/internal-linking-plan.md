# CalcVora Internal Linking Plan

## 1. Hub-and-Spoke Architecture

- **Primary Hub (`/`):** Links to all 10 calculators (via Popular, Categories, Featured, and Recently Added sections), `/calculators`, `/blog`, and featured guides.
- **Directory Hub (`/calculators`):** Categorized directory linking to all 10 calculators across Math & Numbers, Date & Time, and Money & Business.
- **Footer & Header:** Sitewide links to `/`, `/calculators`, `/blog`, `/about`, `/contact`, `/privacy-policy`, `/terms-and-conditions`, `/disclaimer`, `/sitemap`, and all 10 calculator URLs.
- **HTML Sitemap (`/sitemap`):** Links to every calculator, all 14 blog articles, and all static pages.

## 2. Calculator-to-Calculator Cross-Links (`relatedSlugs`)

| Source Calculator | Linked Related Calculators | Anchor Context |
|---|---|---|
| `/percentage-calculator` | `/discount-calculator`, `/profit-calculator`, `/ratio-calculator` | Related Calculators |
| `/age-calculator` | `/date-difference-calculator`, `/time-calculator`, `/percentage-calculator` | Related Calculators |
| `/date-difference-calculator` | `/age-calculator`, `/time-calculator`, `/salary-calculator` | Related Calculators |
| `/time-calculator` | `/date-difference-calculator`, `/salary-calculator`, `/age-calculator` | Related Calculators |
| `/profit-calculator` | `/discount-calculator`, `/percentage-calculator`, `/salary-calculator` | Related Calculators |
| `/salary-calculator` | `/time-calculator`, `/profit-calculator`, `/percentage-calculator` | Related Calculators |
| `/discount-calculator` | `/percentage-calculator`, `/profit-calculator`, `/tip-calculator` | Related Calculators |
| `/tip-calculator` | `/discount-calculator`, `/percentage-calculator`, `/average-calculator` | Related Calculators |
| `/average-calculator` | `/percentage-calculator`, `/ratio-calculator`, `/tip-calculator` | Related Calculators |
| `/ratio-calculator` | `/percentage-calculator`, `/average-calculator`, `/profit-calculator` | Related Calculators |

## 3. Calculator ↔ Blog Bidirectional Links

| Calculator URL | Supporting Blog Article URL |
|---|---|
| `/percentage-calculator` | `/blog/how-to-calculate-percentages-easily` |
| `/age-calculator` | `/blog/how-chronological-age-is-calculated` |
| `/date-difference-calculator` | `/blog/counting-days-and-business-days-between-dates` |
| `/time-calculator` | `/blog/how-to-convert-time-to-decimal-hours` |
| `/profit-calculator` | `/blog/profit-margin-vs-markup-explained` |
| `/salary-calculator` | `/blog/hourly-to-annual-salary-conversion-guide` |
| `/discount-calculator` | `/blog/how-stacked-discounts-and-sales-tax-work` |
| `/tip-calculator` | `/blog/tipping-etiquette-and-bill-splitting-guide` |
| `/average-calculator` | `/blog/mean-median-and-mode-when-to-use-each` |
| `/ratio-calculator` | `/blog/understanding-ratios-and-proportions` |

## 4. Breadcrumb Navigation

Every calculator page and blog article renders `Home > Calculators > [Calculator Name]` or `Home > Blog > [Article Title]` with matching `BreadcrumbList` JSON-LD on calculator pages.
