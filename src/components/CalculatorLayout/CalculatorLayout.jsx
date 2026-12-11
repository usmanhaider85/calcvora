import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, FileDown, Printer, ChevronRight, BookOpen } from 'lucide-react';
import SEOHead from '../SEO/SEOHead';
import CalculatorCard from '../CalculatorCard/CalculatorCard';
import PageHero from '../PageHero';
import FAQAccordion from '../FAQAccordion';
import { getRelatedCalculators } from '../../data/calculators';
import { exportCalculatorPdf } from '../../utils/pdf/exportCalculatorPdf';

export default function CalculatorLayout({
  calculator,
  children,
  pdfPayload,
  copyText,
  formulaSection,
  workedExample,
  explanationSection,
  howToUseSection,
  faqs = [],
  relatedArticleSlug,
  relatedArticleTitle
}) {
  const [copied, setCopied] = useState(false);
  const [pdfMessage, setPdfMessage] = useState(null);
  const [pdfError, setPdfError] = useState(null);

  const relatedCalcs = getRelatedCalculators(calculator.slug);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setPdfError('Clipboard access was denied. You can select and copy the results manually.');
    }
  };

  const handleExportPdf = () => {
    setPdfError(null);
    setPdfMessage(null);
    try {
      const filename = exportCalculatorPdf({
        calculatorTitle: calculator.name,
        slug: calculator.slug,
        ...pdfPayload
      });
      setPdfMessage(`Downloaded ${filename}`);
      setTimeout(() => setPdfMessage(null), 3500);
    } catch (err) {
      setPdfError(err.message || 'Unable to generate PDF. Please run a calculation first.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: calculator.name,
        url: `https://calcvora.com/${calculator.slug}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD'
        },
        description: calculator.seoDescription
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://calcvora.com/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Calculators',
            item: 'https://calcvora.com/calculators'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: calculator.name,
            item: `https://calcvora.com/${calculator.slug}`
          }
        ]
      },
      ...(faqs.length > 0
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer
                }
              }))
            }
          ]
        : [])
    ]
  };

  return (
    <article className="section">
      <SEOHead
        title={calculator.seoTitle}
        description={calculator.seoDescription}
        path={`/${calculator.slug}`}
        schema={schema}
      />

      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/calculators">Calculators</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page">{calculator.name}</span>
        </nav>

        {/* Topic-Specific 3D Hero */}
        <PageHero
          badge={calculator.categoryLabel}
          title={calculator.name}
          subtitle={calculator.shortDescription}
          illustrationType={calculator.id}
        />

        {/* Interactive Calculator Workspace */}
        {children}

        {/* Export / Copy / Print Bar */}
        <div className="calc-actions-bar no-print" aria-label="Result actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopy}
            disabled={!copyText}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied Results' : 'Copy Results'}
          </button>

          <button
            type="button"
            className="btn btn-accent btn-sm"
            onClick={handleExportPdf}
            disabled={!pdfPayload || !pdfPayload.outputs?.length}
          >
            <FileDown size={16} />
            Export PDF
          </button>

          <button type="button" className="btn btn-secondary btn-sm" onClick={handlePrint}>
            <Printer size={16} />
            Print
          </button>
        </div>

        {pdfMessage && (
          <div className="alert alert-success no-print" role="status" style={{ marginTop: '0.75rem' }}>
            {pdfMessage}
          </div>
        )}
        {pdfError && (
          <div className="alert alert-error no-print" role="alert" style={{ marginTop: '0.75rem' }}>
            {pdfError}
          </div>
        )}

        {/* Formula, Worked Example & Educational Cards */}
        <div className="grid grid-2" style={{ marginTop: '2.75rem', alignItems: 'start' }}>
          <div className="card prose">{formulaSection}</div>
          <div className="card prose">{workedExample}</div>
        </div>

        <div className="card prose" style={{ marginTop: '1.25rem', maxWidth: '100%' }}>
          {explanationSection}
        </div>

        {howToUseSection && (
          <div className="card prose" style={{ marginTop: '1.25rem', maxWidth: '100%' }}>
            {howToUseSection}
          </div>
        )}

        {relatedArticleSlug && (
          <div className="card card-callout no-print" style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <BookOpen size={18} color="var(--color-accent)" aria-hidden="true" />
              <strong style={{ color: 'var(--color-accent)' }}>In-Depth Guide</strong>
            </div>
            <p style={{ marginBottom: '0.6rem' }}>
              Want to learn practical tips, edge cases, and real-world examples? Read our full
              guide:
            </p>
            <Link to={`/blog/${relatedArticleSlug}`} style={{ fontWeight: 700 }}>
              {relatedArticleTitle} &rarr;
            </Link>
          </div>
        )}

        {/* Interactive FAQ Section */}
        {faqs.length > 0 && (
          <section style={{ marginTop: '2.75rem', maxWidth: '840px' }} aria-labelledby="faq-heading">
            <h2 id="faq-heading" style={{ marginBottom: '1rem' }}>
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={faqs} />
          </section>
        )}

        {/* Related Calculators */}
        {relatedCalcs.length > 0 && (
          <section
            className="no-print"
            style={{ marginTop: '3rem' }}
            aria-labelledby="related-calcs-heading"
          >
            <h2 id="related-calcs-heading" style={{ marginBottom: '1rem' }}>
              Related Calculators
            </h2>
            <div className="grid grid-3">
              {relatedCalcs.map((rel) => (
                <CalculatorCard key={rel.slug} calculator={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
