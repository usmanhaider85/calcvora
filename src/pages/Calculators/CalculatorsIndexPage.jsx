import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';
import CalculatorSearch from '../../components/Search/CalculatorSearch';
import CalculatorCard from '../../components/CalculatorCard/CalculatorCard';
import { CALCULATORS, CALCULATOR_CATEGORIES } from '../../data/calculators';

export default function CalculatorsIndexPage() {
  return (
    <section className="section">
      <SEOHead
        title="All Online Calculators"
        description="Browse all 10 free online calculators on CalcVora across Math & Numbers, Date & Time, and Money & Business."
        path="/calculators"
      />
      <div className="container">
        <PageHero
          badge="Complete Tool Suite"
          title="All Online Calculators"
          subtitle="Explore our complete suite of 10 fast, browser-based calculators with formulas, worked examples, and PDF export."
          illustrationType="percentage"
        >
          <CalculatorSearch />
        </PageHero>

        {CALCULATOR_CATEGORIES.map((cat) => {
          const tools = CALCULATORS.filter((c) => c.category === cat.id);
          return (
            <div key={cat.id} style={{ marginBottom: '2.75rem' }}>
              <h2 style={{ marginBottom: '0.4rem' }}>{cat.name}</h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.15rem' }}>
                {cat.description}
              </p>
              <div className="grid grid-3">
                {tools.map((calc) => (
                  <CalculatorCard key={calc.slug} calculator={calc} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
