import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Globe, Accessibility } from 'lucide-react';
import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';

export default function AboutPage() {
  return (
    <section className="section">
      <SEOHead
        title="About Us"
        description="Learn about CalcVora, our mission to provide fast, accurate, privacy-first everyday online calculators for international users."
        path="/about"
      />
      <div className="container">
        <PageHero
          badge="About CalcVora"
          title="Built for Fast, Verifiable Everyday Math"
          subtitle="CalcVora (calcvora.com) is a free, browser-based collection of everyday calculators designed for users across the United States, United Kingdom, Canada, Australia, New Zealand, and worldwide."
          illustrationType="average"
        />

        <div className="grid grid-2" style={{ marginBottom: '2rem' }}>
          <div className="card">
            <Zap size={24} color="var(--color-primary)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.2rem' }}>Accuracy First</h2>
            <p style={{ marginBottom: 0 }}>
              Every calculator uses transparent, unit-tested mathematical formulas with step-by-step
              explanations and worked examples so you can verify every number.
            </p>
          </div>

          <div className="card">
            <ShieldCheck size={24} color="var(--brand-emerald)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.2rem' }}>Privacy by Design</h2>
            <p style={{ marginBottom: 0 }}>
              All calculations and PDF exports execute locally in your browser. We do not require
              accounts or store your inputs on a server.
            </p>
          </div>

          <div className="card">
            <Globe size={24} color="var(--brand-cyan)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.2rem' }}>International Compatibility</h2>
            <p style={{ marginBottom: 0 }}>
              Financial tools support USD, GBP, CAD, and AUD formatting, and date tools follow
              unambiguous ISO calendar standards.
            </p>
          </div>

          <div className="card">
            <Accessibility size={24} color="var(--color-accent)" aria-hidden="true" />
            <h2 style={{ marginTop: '0.75rem', fontSize: '1.2rem' }}>Speed &amp; Accessibility</h2>
            <p style={{ marginBottom: 0 }}>
              Built as a lightweight static application with keyboard navigation, screen-reader
              labels, dark/light themes, and mobile-first layouts.
            </p>
          </div>
        </div>

        <div className="card card-callout" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ marginBottom: '0.25rem', fontSize: '1.2rem' }}>Explore CalcVora</h2>
            <p style={{ marginBottom: 0 }}>
              Jump straight into our 10 calculators or read our step-by-step educational guides.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to="/calculators" className="btn btn-primary btn-sm">
              All 10 Calculators
            </Link>
            <Link to="/blog" className="btn btn-accent btn-sm">
              Read Guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
