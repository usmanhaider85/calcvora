import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';

export default function TermsPage() {
  return (
    <section className="section">
      <SEOHead
        title="Terms and Conditions"
        description="Terms and Conditions for using the free online calculators and educational guides on CalcVora."
        path="/terms-and-conditions"
      />
      <div className="container">
        <PageHero
          badge="Legal • Updated December 2026"
          title="Terms and Conditions"
          subtitle="By accessing and using CalcVora (calcvora.com), you agree to the following terms governing use of our calculators and guides."
          illustrationType="ratio"
        />

        <div className="grid grid-3">
          <div className="card">
            <h2>1. Permitted Use</h2>
            <p style={{ marginBottom: 0 }}>
              CalcVora provides free online calculators and educational articles for personal,
              educational, and commercial reference. You may not attempt to disrupt website
              availability or scrape content in a way that degrades service for others.
            </p>
          </div>

          <div className="card">
            <h2>2. Accuracy &amp; Availability</h2>
            <p style={{ marginBottom: 0 }}>
              While we test our formulas carefully, all tools are provided &ldquo;as is&rdquo; and
              &ldquo;as available&rdquo; without warranties of any kind. Users are responsible for
              verifying critical financial, legal, payroll, or tax figures independently.
            </p>
          </div>

          <div className="card">
            <h2>3. Intellectual Property</h2>
            <p style={{ marginBottom: 0 }}>
              All original articles, interface designs, illustrations, and branding on CalcVora
              remain the property of CalcVora.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
