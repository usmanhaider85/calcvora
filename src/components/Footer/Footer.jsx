import { Link } from 'react-router-dom';
import { CALCULATORS } from '../../data/calculators';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="brand-logo"
              style={{ color: '#ffffff', marginBottom: '0.75rem' }}
            >
              <img src="/favicon.svg" alt="" width="28" height="28" />
              <span>CalcVora</span>
            </Link>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem', maxWidth: '320px' }}>
              Fast, accurate, and free everyday online calculators built for international users
              across the US, UK, Canada, Australia, and New Zealand.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Popular Tools</h3>
            <ul className="footer-links">
              {CALCULATORS.slice(0, 5).map((calc) => (
                <li key={calc.slug}>
                  <Link to={`/${calc.slug}`}>{calc.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">More Calculators</h3>
            <ul className="footer-links">
              {CALCULATORS.slice(5).map((calc) => (
                <li key={calc.slug}>
                  <Link to={`/${calc.slug}`}>{calc.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Resources & Legal</h3>
            <ul className="footer-links">
              <li>
                <Link to="/blog">Blog & Guides</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/disclaimer">Disclaimer</Link>
              </li>
              <li>
                <Link to="/sitemap">Sitemap</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} CalcVora (calcvora.com). All rights reserved.</span>
          <span>Browser-based calculations — no sign-up required.</span>
        </div>
      </div>
    </footer>
  );
}
