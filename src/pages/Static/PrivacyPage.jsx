import SEOHead from '../../components/SEO/SEOHead';
import PageHero from '../../components/PageHero';

export default function PrivacyPage() {
  return (
    <section className="section">
      <SEOHead
        title="Privacy Policy"
        description="CalcVora Privacy Policy: learn how browser-based calculations work and how we protect your privacy."
        path="/privacy-policy"
      />
      <div className="container">
        <PageHero
          badge="Legal & Privacy • Updated December 2026"
          title="Privacy Policy"
          subtitle="CalcVora processes all calculator inputs and PDF exports locally in your browser—never on a backend database."
          illustrationType="default"
        />

        <div className="grid grid-2">
          <div className="card">
            <h2>1. Information We Do Not Collect</h2>
            <p style={{ marginBottom: 0 }}>
              We do not require user accounts, logins, or personal registration. Calculator inputs,
              dates, financial figures, and generated PDF reports remain on your device.
            </p>
          </div>

          <div className="card">
            <h2>2. Browser Preferences</h2>
            <p style={{ marginBottom: 0 }}>
              Your light/dark theme selection is stored locally in your browser via{' '}
              <code>localStorage</code> so your preference persists between visits.
            </p>
          </div>

          <div className="card">
            <h2>3. Server Logs &amp; Hosting</h2>
            <p style={{ marginBottom: 0 }}>
              Like most static websites, our hosting provider may process standard technical request
              metadata (such as IP address, browser type, and requested URL) temporarily to deliver
              pages securely and prevent abuse.
            </p>
          </div>

          <div className="card">
            <h2>4. External Links &amp; Contact</h2>
            <p style={{ marginBottom: 0 }}>
              Our site may link to external resources whose privacy practices we do not control.
              Questions about this policy can be sent to{' '}
              <a href="mailto:hello@calcvora.com">hello@calcvora.com</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
