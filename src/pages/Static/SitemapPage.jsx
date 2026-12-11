import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';
import { CALCULATORS } from '../../data/calculators';
import { ARTICLES } from '../../data/articles';

export default function SitemapPage() {
  return (
    <section className="section">
      <SEOHead
        title="Sitemap"
        description="Complete HTML sitemap of all calculators, educational guides, and pages on CalcVora."
        path="/sitemap"
      />
      <div className="container">
        <PageHero
          badge="Site Directory"
          title="HTML Sitemap"
          subtitle="Browse every public page, calculator, and educational guide available on CalcVora."
          illustrationType="date-difference"
        />

        <div className="grid grid-3">
          <div className="card cat-card-money">
            <h2>Calculators (10)</h2>
            <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
              {CALCULATORS.map((c) => (
                <li key={c.slug} style={{ marginBottom: '0.45rem' }}>
                  <Link to={`/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card cat-card-math">
            <h2>Guides &amp; Blog ({ARTICLES.length})</h2>
            <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
              {ARTICLES.map((a) => (
                <li key={a.slug} style={{ marginBottom: '0.45rem' }}>
                  <Link to={`/blog/${a.slug}`}>{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card cat-card-datetime">
            <h2>Website Pages</h2>
            <ul style={{ paddingLeft: '1.25rem', margin: 0 }}>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/">Home</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/calculators">All Calculators</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/blog">Blog Index</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/about">About Us</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              </li>
              <li style={{ marginBottom: '0.45rem' }}>
                <Link to="/disclaimer">Disclaimer</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
