import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import { CALCULATORS } from '../data/calculators';
import { ARTICLES } from '../data/articles';
import { KEYWORD_MAP, ALL_MAPPED_KEYWORDS } from '../seo/keywordMap';

describe('SEO Keyword & Metadata Integrity', () => {
  it('maps all 100 unique keywords across the 10 calculators', () => {
    expect(Object.keys(KEYWORD_MAP)).toHaveLength(10);
    expect(ALL_MAPPED_KEYWORDS).toHaveLength(100);
    const unique = new Set(ALL_MAPPED_KEYWORDS.map((k) => k.toLowerCase()));
    expect(unique.size).toBe(100);
  });

  it('gives all 10 calculators unique SEO titles, descriptions, and slugs', () => {
    expect(CALCULATORS).toHaveLength(10);
    const titles = new Set(CALCULATORS.map((c) => c.seoTitle));
    const descs = new Set(CALCULATORS.map((c) => c.seoDescription));
    const slugs = new Set(CALCULATORS.map((c) => c.slug));
    expect(titles.size).toBe(10);
    expect(descs.size).toBe(10);
    expect(slugs.size).toBe(10);

    for (const calc of CALCULATORS) {
      expect(KEYWORD_MAP[calc.slug]).toBeDefined();
      expect(calc.seoTitle.toLowerCase()).toContain(KEYWORD_MAP[calc.slug].primaryKeyword);
    }
  });

  it('verifies sitemap.xml and robots.txt contain all public calculator and blog routes', () => {
    const sitemap = fs.readFileSync(path.resolve('public/sitemap.xml'), 'utf8');
    const robots = fs.readFileSync(path.resolve('public/robots.txt'), 'utf8');

    expect(robots).toContain('Sitemap: https://calcvora.com/sitemap.xml');

    for (const calc of CALCULATORS) {
      expect(sitemap).toContain(`https://calcvora.com/${calc.slug}`);
    }
    for (const article of ARTICLES) {
      expect(sitemap).toContain(`https://calcvora.com/blog/${article.slug}`);
    }
  });
});
