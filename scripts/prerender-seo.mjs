import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CALCULATORS } from '../src/data/calculators.js';
import { ARTICLES } from '../src/data/articles.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const templatePath = path.join(distDir, 'index.html');
const BASE_URL = 'https://calcvora.com';

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml({
  routePath,
  title,
  description,
  h1,
  type = 'website',
  noindex = false,
  schema = null
}) {
  const fullTitle = title.includes('CalcVora') ? title : `${title} | CalcVora`;
  const canonicalUrl = `${BASE_URL}${routePath === '/' ? '/' : routePath}`;

  let html = baseHtml;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(fullTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );

  const seoTags = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow'}" />`,
    `<meta property="og:site_name" content="CalcVora" />`,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:type" content="${escapeHtml(type)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    ...(schema
      ? [`<script id="calcvora-ld-json" type="application/ld+json">${JSON.stringify(schema)}</script>`]
      : [])
  ].join('\n    ');

  html = html.replace('</head>', `    ${seoTags}\n  </head>`);

  // Semantic fallback inside #root for non-JS crawlers (replaced on React hydration)
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main style="max-width:960px;margin:2rem auto;padding:0 1rem;font-family:sans-serif"><h1>${escapeHtml(h1 || title)}</h1><p>${escapeHtml(description)}</p></main></div>`
  );

  return html;
}

const staticRoutes = [
  {
    routePath: '/',
    title: 'CalcVora — Free Online Everyday Calculators',
    description:
      'Fast, accurate, free online calculators for percentage, age, date difference, time, profit, salary, discount, tip, average, and ratio calculations with PDF export.',
    h1: 'Fast, Accurate Online Calculators for Everyday Decisions',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'CalcVora',
      url: 'https://calcvora.com/'
    }
  },
  {
    routePath: '/calculators',
    title: 'All Online Calculators | CalcVora',
    description:
      'Browse all 10 free online calculators on CalcVora across Math & Numbers, Date & Time, and Money & Business.',
    h1: 'All Online Calculators'
  },
  {
    routePath: '/blog',
    title: 'Calculator Guides & Educational Blog | CalcVora',
    description:
      'Practical guides, formulas, and worked examples for percentages, salaries, profit margins, date math, ratios, and everyday calculations.',
    h1: 'Calculator Guides & Blog'
  },
  {
    routePath: '/about',
    title: 'About Us | CalcVora',
    description:
      'Learn about CalcVora, our mission to provide fast, accurate, privacy-first everyday online calculators for international users.',
    h1: 'Built for Fast, Verifiable Everyday Math'
  },
  {
    routePath: '/contact',
    title: 'Contact Us | CalcVora',
    description:
      'How to report a bug, suggest a new calculator, or get in touch with the CalcVora team.',
    h1: 'Contact CalcVora'
  },
  {
    routePath: '/privacy-policy',
    title: 'Privacy Policy | CalcVora',
    description:
      'CalcVora Privacy Policy: learn how browser-based calculations work and how we protect your privacy.',
    h1: 'Privacy Policy'
  },
  {
    routePath: '/terms-and-conditions',
    title: 'Terms and Conditions | CalcVora',
    description:
      'Terms and Conditions for using the free online calculators and educational guides on CalcVora.',
    h1: 'Terms and Conditions'
  },
  {
    routePath: '/disclaimer',
    title: 'Disclaimer | CalcVora',
    description:
      'Important disclaimer regarding financial, tax, payroll, and educational calculations on CalcVora.',
    h1: 'Disclaimer'
  },
  {
    routePath: '/sitemap',
    title: 'Sitemap | CalcVora',
    description: 'Complete HTML sitemap of all calculators, educational guides, and pages on CalcVora.',
    h1: 'HTML Sitemap'
  }
];

const calculatorRoutes = CALCULATORS.map((c) => ({
  routePath: `/${c.slug}`,
  title: c.seoTitle,
  description: c.seoDescription,
  h1: c.name,
  schema: {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: c.name,
    url: `${BASE_URL}/${c.slug}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description: c.seoDescription
  }
}));

const articleRoutes = ARTICLES.map((a) => ({
  routePath: `/blog/${a.slug}`,
  title: a.title,
  description: a.metaDescription,
  h1: a.title,
  type: 'article',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.metaDescription,
    datePublished: a.publishedAt,
    publisher: { '@type': 'Organization', name: 'CalcVora', url: BASE_URL }
  }
}));

const allRoutes = [...staticRoutes, ...calculatorRoutes, ...articleRoutes];

for (const route of allRoutes) {
  const html = buildRouteHtml(route);
  if (route.routePath === '/') {
    fs.writeFileSync(templatePath, html, 'utf8');
  } else {
    const targetDir = path.join(distDir, route.routePath.replace(/^\//, ''));
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  }
}

console.log(`Prerendered SEO HTML for ${allRoutes.length} routes in dist/.`);

// Generate dist/404.html for Cloudflare Pages native 404 handling
const notFoundHtml = buildRouteHtml({
  routePath: '/404',
  title: 'Page Not Found (404)',
  description: 'The page you requested could not be found on CalcVora.',
  h1: 'Page Not Found',
  noindex: true
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
console.log('Generated dist/404.html.');
