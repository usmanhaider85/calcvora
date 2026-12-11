import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';
import CalculatorSearch from '../../components/Search/CalculatorSearch';

export default function NotFoundPage() {
  return (
    <section className="section">
      <SEOHead
        title="Page Not Found (404)"
        description="The page you requested could not be found on CalcVora."
        path="/404"
        noindex={true}
      />
      <div className="container">
        <PageHero
          badge="404 Error"
          title="Page Not Found"
          subtitle="Sorry, the page you are looking for does not exist or may have moved. Try searching for a calculator below or return to the homepage."
          illustrationType="404"
        >
          <div style={{ marginBottom: '1.25rem' }}>
            <CalculatorSearch />
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/calculators" className="btn btn-accent">
              Browse All Calculators
            </Link>
          </div>
        </PageHero>
      </div>
    </section>
  );
}
