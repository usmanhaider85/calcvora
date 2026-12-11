import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, FileDown, Globe, Smartphone, ArrowRight } from 'lucide-react';
import SEOHead from '../../components/SEO/SEOHead';
import CalculatorSearch from '../../components/Search/CalculatorSearch';
import CalculatorCard from '../../components/CalculatorCard/CalculatorCard';
import Hero3DScene from '../../components/Illustrations/Hero3DScene';
import Topic3DIllustration from '../../components/Illustrations/Topic3DIllustration';
import FAQAccordion from '../../components/FAQAccordion';
import { CALCULATORS, CALCULATOR_CATEGORIES } from '../../data/calculators';
import { ARTICLES } from '../../data/articles';

const HOME_FAQS = [
  {
    question: 'Are all calculators on CalcVora free to use?',
    answer:
      'Yes. All 10 calculators and PDF exports on CalcVora are 100% free with no account registration, paywalls, or usage limits.'
  },
  {
    question: 'Do my numbers or dates get sent to a server?',
    answer:
      'No. Every calculation and PDF export runs directly in your web browser, keeping your financial and personal inputs private.'
  },
  {
    question: 'Which currencies and regions does CalcVora support?',
    answer:
      'Our financial calculators support USD, GBP, CAD, and AUD formatting, and our date and math tools follow unambiguous international standards.'
  },
  {
    question: 'Can I export my results to PDF on mobile and desktop?',
    answer:
      'Yes. Every calculator includes a one-click PDF export button that generates a clean report containing your inputs, calculated results, and formula.'
  }
];

const CATEGORY_META = {
  'math-numbers': { cardClass: 'cat-card-math', illustration: 'percentage' },
  'date-time': { cardClass: 'cat-card-datetime', illustration: 'time' },
  'money-business': { cardClass: 'cat-card-money', illustration: 'profit' }
};

export default function HomePage() {
  const popularCalcs = CALCULATORS.filter((c) => c.popular);
  const featuredCalcs = CALCULATORS.filter((c) => c.featured);
  const recentCalcs = CALCULATORS.filter((c) => c.recent);
  const latestArticles = ARTICLES.slice(0, 6);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CalcVora',
    url: 'https://calcvora.com/',
    description:
      'Free, accurate, fast online everyday calculators for percentage, age, date difference, time, profit, salary, discount, tip, average, and ratio.'
  };

  return (
    <>
      <SEOHead
        title="CalcVora — Free Online Everyday Calculators"
        description="Fast, accurate, free online calculators for percentage, age, date difference, time, profit, salary, discount, tip, average, and ratio calculations with PDF export."
        path="/"
        schema={schema}
      />

      {/* 3D Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <div className="hero-glow-bar" aria-hidden="true" />
              <span className="badge badge-accent" style={{ marginBottom: '0.85rem' }}>
                10 Free Everyday Calculation Tools
              </span>
              <h1 style={{ marginBottom: '0.9rem' }}>
                Fast, Accurate Online Calculators for{' '}
                <span className="gradient-text">Everyday Decisions</span>
              </h1>
              <p
                style={{
                  fontSize: '1.1rem',
                  color: 'var(--color-text-secondary)',
                  marginBottom: '1.4rem',
                  maxWidth: '580px'
                }}
              >
                Compute percentages, exact age, date differences, work hours, profit margins,
                salaries, discounts, tips, averages, and ratios—instantly in your browser with
                one-click PDF export.
              </p>

              <CalculatorSearch />

              <div className="hero-cta-row">
                <Link to="/calculators" className="btn btn-primary">
                  Explore All Calculators <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/blog" className="btn btn-accent">
                  Read Guides &amp; Formulas
                </Link>
              </div>
            </div>

            <Hero3DScene />
          </div>
        </div>
      </section>

      {/* Popular Calculators */}
      <section className="section" aria-labelledby="popular-heading">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.25rem'
            }}
          >
            <h2 id="popular-heading" style={{ marginBottom: 0 }}>
              Popular Calculators
            </h2>
            <Link to="/calculators" style={{ fontWeight: 600 }}>
              View all 10 tools &rarr;
            </Link>
          </div>
          <div className="grid grid-3">
            {popularCalcs.map((calc) => (
              <CalculatorCard key={calc.slug} calculator={calc} />
            ))}
          </div>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="section section-alt" aria-labelledby="categories-heading">
        <div className="container">
          <h2 id="categories-heading" style={{ marginBottom: '1.25rem' }}>
            Explore Categories
          </h2>
          <div className="grid grid-3">
            {CALCULATOR_CATEGORIES.map((cat) => {
              const catTools = CALCULATORS.filter((c) => c.category === cat.id);
              const meta = CATEGORY_META[cat.id] || {
                cardClass: '',
                illustration: 'percentage'
              };
              return (
                <div className={`card ${meta.cardClass}`} key={cat.id}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      marginBottom: '0.65rem'
                    }}
                  >
                    <h3 style={{ marginBottom: 0 }}>{cat.name}</h3>
                    <Topic3DIllustration type={meta.illustration} size={56} />
                  </div>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                    {cat.description}
                  </p>
                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.45rem'
                    }}
                  >
                    {catTools.map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          to={`/${tool.slug}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.35rem',
                            fontWeight: 600
                          }}
                        >
                          <ArrowRight size={14} aria-hidden="true" />
                          {tool.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured & Recently Added */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <h2 id="featured-heading" style={{ marginBottom: '1.25rem' }}>
            Featured Calculator Tools
          </h2>
          <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
            {featuredCalcs.map((calc) => (
              <CalculatorCard key={calc.slug} calculator={calc} />
            ))}
          </div>

          <h2 id="recent-heading" style={{ marginBottom: '1.25rem' }}>
            Recently Added Tools
          </h2>
          <div className="grid grid-3">
            {recentCalcs.map((calc) => (
              <CalculatorCard key={calc.slug} calculator={calc} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose CalcVora */}
      <section className="section section-alt" aria-labelledby="why-heading">
        <div className="container">
          <h2 id="why-heading" style={{ marginBottom: '1.25rem' }}>
            Why Choose CalcVora?
          </h2>
          <div className="grid grid-3">
            <div className="card">
              <Zap size={24} color="var(--color-primary)" aria-hidden="true" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.05rem' }}>Instant &amp; Accurate</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                Verified mathematical formulas with input validation and step-by-step breakdowns.
              </p>
            </div>
            <div className="card">
              <FileDown size={24} color="var(--color-accent)" aria-hidden="true" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.05rem' }}>Clean PDF Export</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                Download formatted PDF reports of your inputs, results, and formulas in one click.
              </p>
            </div>
            <div className="card">
              <Globe size={24} color="var(--brand-cyan)" aria-hidden="true" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.05rem' }}>Free &amp; International</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                100% free access with USD, GBP, CAD, and AUD formatting plus ISO date standards.
              </p>
            </div>
            <div className="card">
              <ShieldCheck size={24} color="var(--brand-emerald)" aria-hidden="true" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.05rem' }}>100% Private</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                All calculations run locally in your browser—no accounts or server data storage.
              </p>
            </div>
            <div className="card">
              <Smartphone size={24} color="var(--brand-violet)" aria-hidden="true" />
              <h3 style={{ marginTop: '0.75rem', fontSize: '1.05rem' }}>Mobile-First UX</h3>
              <p style={{ marginBottom: 0, fontSize: '0.92rem', color: 'var(--color-text-muted)' }}>
                Responsive touch-friendly controls, dark/light theme, and crisp typography on any
                screen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="section" aria-labelledby="articles-heading">
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.25rem'
            }}
          >
            <h2 id="articles-heading" style={{ marginBottom: 0 }}>
              Featured Articles &amp; Guides
            </h2>
            <Link to="/blog" style={{ fontWeight: 600 }}>
              Read all articles &rarr;
            </Link>
          </div>
          <div className="grid grid-3">
            {latestArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="card card-interactive"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.6rem'
                  }}
                >
                  <span className="badge">{article.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {article.readTime}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{article.title}</h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--color-text-muted)',
                    marginBottom: '0.75rem'
                  }}
                >
                  {article.metaDescription}
                </p>
                <span style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Read guide &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="section section-alt" aria-labelledby="home-faq-heading">
        <div className="container" style={{ maxWidth: '840px' }}>
          <h2 id="home-faq-heading" style={{ marginBottom: '1.25rem' }}>
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={HOME_FAQS} />
        </div>
      </section>
    </>
  );
}
