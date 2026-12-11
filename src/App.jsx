import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import HomePage from './pages/Home/HomePage';

// Code-split routes for faster initial load
const CalculatorsIndexPage = lazy(() => import('./pages/Calculators/CalculatorsIndexPage'));
const BlogIndexPage = lazy(() => import('./pages/Blog/BlogIndexPage'));
const BlogArticlePage = lazy(() => import('./pages/Blog/BlogArticlePage'));
const AboutPage = lazy(() => import('./pages/Static/AboutPage'));
const ContactPage = lazy(() => import('./pages/Static/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/Static/PrivacyPage'));
const TermsPage = lazy(() => import('./pages/Static/TermsPage'));
const DisclaimerPage = lazy(() => import('./pages/Static/DisclaimerPage'));
const SitemapPage = lazy(() => import('./pages/Static/SitemapPage'));
const NotFoundPage = lazy(() => import('./pages/Static/NotFoundPage'));

const PercentageCalculatorPage = lazy(
  () => import('./calculators/percentage-calculator/PercentageCalculatorPage')
);
const AgeCalculatorPage = lazy(() => import('./calculators/age-calculator/AgeCalculatorPage'));
const DateDifferenceCalculatorPage = lazy(
  () => import('./calculators/date-difference-calculator/DateDifferenceCalculatorPage')
);
const TimeCalculatorPage = lazy(() => import('./calculators/time-calculator/TimeCalculatorPage'));
const ProfitCalculatorPage = lazy(
  () => import('./calculators/profit-calculator/ProfitCalculatorPage')
);
const SalaryCalculatorPage = lazy(
  () => import('./calculators/salary-calculator/SalaryCalculatorPage')
);
const DiscountCalculatorPage = lazy(
  () => import('./calculators/discount-calculator/DiscountCalculatorPage')
);
const TipCalculatorPage = lazy(() => import('./calculators/tip-calculator/TipCalculatorPage'));
const AverageCalculatorPage = lazy(
  () => import('./calculators/average-calculator/AverageCalculatorPage')
);
const RatioCalculatorPage = lazy(() => import('./calculators/ratio-calculator/RatioCalculatorPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="container section" style={{ minHeight: '45vh' }} role="status">
      <p style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="main-content">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/calculators" element={<CalculatorsIndexPage />} />

              {/* 10 Calculator Routes */}
              <Route path="/percentage-calculator" element={<PercentageCalculatorPage />} />
              <Route path="/age-calculator" element={<AgeCalculatorPage />} />
              <Route
                path="/date-difference-calculator"
                element={<DateDifferenceCalculatorPage />}
              />
              <Route path="/time-calculator" element={<TimeCalculatorPage />} />
              <Route path="/profit-calculator" element={<ProfitCalculatorPage />} />
              <Route path="/salary-calculator" element={<SalaryCalculatorPage />} />
              <Route path="/discount-calculator" element={<DiscountCalculatorPage />} />
              <Route path="/tip-calculator" element={<TipCalculatorPage />} />
              <Route path="/average-calculator" element={<AverageCalculatorPage />} />
              <Route path="/ratio-calculator" element={<RatioCalculatorPage />} />

              {/* Blog Routes */}
              <Route path="/blog" element={<BlogIndexPage />} />
              <Route path="/blog/:slug" element={<BlogArticlePage />} />

              {/* Static & Legal Routes */}
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPage />} />
              <Route path="/terms-and-conditions" element={<TermsPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />

              {/* 404 Catch-All */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
