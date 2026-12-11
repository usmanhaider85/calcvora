import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';
import { ARTICLES } from '../../data/articles';

const CATEGORIES = ['All', 'Math & Numbers', 'Date & Time', 'Money & Business', 'Guides'];

export default function BlogIndexPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const featuredArticle = ARTICLES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const catMatch = selectedCategory === 'All' || a.category === selectedCategory;
      const textMatch =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.metaDescription.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <section className="section">
      <SEOHead
        title="Calculator Guides & Educational Blog"
        description="Practical guides, formulas, and worked examples for percentages, salaries, profit margins, date math, ratios, and everyday calculations."
        path="/blog"
      />
      <div className="container">
        <PageHero
          badge="Editorial Guides & Formulas"
          title="Calculator Guides & Blog"
          subtitle="Clear, practical explanations of everyday formulas, international conventions, and real-world calculation examples."
          illustrationType="blog"
        >
          <div className="search-input-box" style={{ maxWidth: '480px' }}>
            <Search size={18} className="search-icon" aria-hidden="true" />
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (e.g., margin, salary, ratio)..."
            />
          </div>
        </PageHero>

        {/* Featured Article Spotlight */}
        {featuredArticle && selectedCategory === 'All' && !query.trim() && (
          <Link
            to={`/blog/${featuredArticle.slug}`}
            className="card card-interactive card-callout"
            style={{
              display: 'block',
              textDecoration: 'none',
              color: 'inherit',
              marginBottom: '2rem'
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '0.6rem'
              }}
            >
              <span className="badge badge-accent">Featured Guide &bull; {featuredArticle.category}</span>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                {featuredArticle.readTime}
              </span>
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>{featuredArticle.title}</h2>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.85rem', maxWidth: '760px' }}>
              {featuredArticle.intro}
            </p>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 700,
                color: 'var(--color-primary)'
              }}
            >
              Read Featured Guide <ArrowRight size={16} aria-hidden="true" />
            </span>
          </Link>
        )}

        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}
          role="group"
          aria-label="Filter articles by category"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '2.5rem 1.25rem' }}>
            <p style={{ marginBottom: '1rem', color: 'var(--color-text-muted)' }}>
              No articles matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-3">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="card card-interactive"
                style={{
                  textDecoration: 'none',
                  color: 'inherit',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.6rem'
                    }}
                  >
                    <span className="badge">{article.category}</span>
                    <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
                      {article.readTime}
                    </span>
                  </div>
                  <h2 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{article.title}</h2>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--color-text-muted)',
                      marginBottom: '0.85rem'
                    }}
                  >
                    {article.metaDescription}
                  </p>
                </div>
                <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-primary)' }}>
                  Read article &rarr;
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
