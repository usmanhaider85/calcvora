import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Calculator } from 'lucide-react';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';
import FAQAccordion from '../../components/FAQAccordion';
import { getArticleBySlug, ARTICLES } from '../../data/articles';
import { getCalculatorBySlug } from '../../data/calculators';
import NotFoundPage from '../Static/NotFoundPage';

export default function BlogArticlePage() {
  const { slug } = useParams();
  const article = getArticleBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedCalc = getCalculatorBySlug(article.relatedCalculatorSlug);
  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    publisher: {
      '@type': 'Organization',
      name: 'CalcVora',
      url: 'https://calcvora.com'
    },
    mainEntityOfPage: `https://calcvora.com/blog/${article.slug}`
  };

  return (
    <article className="section">
      <SEOHead
        title={article.title}
        description={article.metaDescription}
        path={`/blog/${article.slug}`}
        type="article"
        schema={schema}
      />

      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/blog">Blog</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{article.title}</span>
        </nav>

        <PageHero
          badge={`${article.category} • ${article.readTime}`}
          title={article.title}
          subtitle={article.intro}
          illustrationType={relatedCalc ? relatedCalc.id : 'blog'}
        />

        <div className="article-layout">
          <div className="prose">
            {relatedCalc && (
              <div className="card card-callout" style={{ marginBottom: '1.75rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.35rem'
                  }}
                >
                  <Calculator size={18} color="var(--color-accent)" aria-hidden="true" />
                  <strong style={{ color: 'var(--color-accent)' }}>Try the Interactive Tool</strong>
                </div>
                <p style={{ marginBottom: '0.75rem', fontSize: '0.95rem' }}>
                  {relatedCalc.shortDescription}
                </p>
                <Link to={`/${relatedCalc.slug}`} className="btn btn-primary btn-sm">
                  Open {relatedCalc.name}
                </Link>
              </div>
            )}

            {article.sections.map((sec, idx) => (
              <section
                key={idx}
                id={`section-${idx}`}
                className="card"
                style={{ marginBottom: '1.25rem' }}
              >
                <h2 style={{ marginTop: 0 }}>{sec.heading}</h2>
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.formula && <div className="formula-box">{sec.formula}</div>}
                {sec.bullets && (
                  <ul style={{ marginBottom: 0 }}>
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {article.faqs && article.faqs.length > 0 && (
              <section style={{ marginTop: '2rem' }}>
                <h2>Frequently Asked Questions</h2>
                <FAQAccordion items={article.faqs} />
              </section>
            )}
          </div>

          <aside className="article-toc" aria-label="Article Table of Contents">
            <h3 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>In This Guide</h3>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.55rem',
                fontSize: '0.9rem'
              }}
            >
              {article.sections.map((sec, idx) => (
                <li key={idx}>
                  <a href={`#section-${idx}`}>{sec.heading}</a>
                </li>
              ))}
            </ul>
            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--color-border)',
                fontSize: '0.82rem',
                color: 'var(--color-text-muted)'
              }}
            >
              Published {article.publishedAt}
            </div>
          </aside>
        </div>

        <section style={{ marginTop: '3rem' }} aria-labelledby="more-articles-heading">
          <h2 id="more-articles-heading" style={{ marginBottom: '1rem' }}>
            More Guides
          </h2>
          <div className="grid grid-3">
            {otherArticles.map((other) => (
              <Link
                key={other.slug}
                to={`/blog/${other.slug}`}
                className="card card-interactive"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <span className="badge" style={{ marginBottom: '0.5rem' }}>
                  {other.category}
                </span>
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>{other.title}</h3>
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Read article &rarr;
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
