import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';

export default function DisclaimerPage() {
  return (
    <section className="section">
      <SEOHead
        title="Disclaimer"
        description="Important disclaimer regarding financial, tax, payroll, and educational calculations on CalcVora."
        path="/disclaimer"
      />
      <div className="container">
        <PageHero
          badge="Important Notice"
          title="Disclaimer"
          subtitle="The calculators, formulas, and educational guides on CalcVora (calcvora.com) are provided strictly for general informational and educational purposes."
          illustrationType="discount"
        />

        <div className="grid grid-2">
          <div className="card">
            <h2>Not Professional Financial, Tax, or Legal Advice</h2>
            <p style={{ marginBottom: 0 }}>
              CalcVora is not a licensed financial advisor, accountant, tax consultant, or legal
              firm. Results from tools such as the Profit Calculator, Salary Calculator, Discount
              Calculator, and Tip Calculator do not account for jurisdiction-specific income
              taxes, payroll deductions, statutory holidays, or regulatory rules.
            </p>
          </div>

          <div className="card">
            <h2>Currency Formatting Notice</h2>
            <p style={{ marginBottom: 0 }}>
              Selecting USD, GBP, CAD, or AUD in financial calculators changes the currency symbol
              and number formatting only. CalcVora does not perform live foreign exchange currency
              conversion.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
