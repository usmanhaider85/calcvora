import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Bug } from 'lucide-react';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';

export default function ContactPage() {
  return (
    <section className="section">
      <SEOHead
        title="Contact Us"
        description="How to report a bug, suggest a new calculator, or get in touch with the CalcVora team."
        path="/contact"
      />
      <div className="container">
        <PageHero
          badge="Get in Touch"
          title="Contact CalcVora"
          subtitle="We welcome feedback, bug reports, formula verification questions, and suggestions for new everyday calculators."
          illustrationType="time"
        />

        <div className="grid grid-3" style={{ marginBottom: '2rem' }}>
          <div className="card card-callout">
            <Mail size={24} color="var(--color-accent)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.15rem' }}>Email Maintainers</h2>
            <p style={{ fontSize: '0.93rem' }}>
              CalcVora is a static-first web application without server-side form processing. Reach
              us directly at:
            </p>
            <a href="mailto:hello@calcvora.com" className="btn btn-primary btn-sm">
              hello@calcvora.com
            </a>
          </div>

          <div className="card">
            <Bug size={24} color="var(--color-primary)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.15rem' }}>Report a Calculation Issue</h2>
            <p style={{ fontSize: '0.93rem', marginBottom: 0 }}>
              Please include the calculator name, the exact input values used, your browser/device,
              and the result you expected so we can reproduce and verify it quickly.
            </p>
          </div>

          <div className="card">
            <MessageSquare size={24} color="var(--brand-cyan)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.15rem' }}>Suggest a New Tool</h2>
            <p style={{ fontSize: '0.93rem', marginBottom: '0.75rem' }}>
              Have an everyday math, date, or finance calculator you would like to see on CalcVora?
              Send us your use case.
            </p>
            <Link to="/blog" style={{ fontWeight: 600 }}>
              Browse existing guides &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
