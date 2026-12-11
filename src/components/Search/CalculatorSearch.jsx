import { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CALCULATORS } from '../../data/calculators';

export default function CalculatorSearch({
  placeholder = 'Search calculators (e.g., percentage, salary, age, tip)...'
}) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return CALCULATORS.filter(
      (calc) =>
        calc.name.toLowerCase().includes(q) ||
        calc.categoryLabel.toLowerCase().includes(q) ||
        calc.shortDescription.toLowerCase().includes(q) ||
        calc.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (matches.length > 0) {
      setIsOpen(false);
      navigate(`/${matches[0].slug}`);
    }
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search calculators">
        <div className="search-input-box">
          <Search size={19} className="search-icon" aria-hidden="true" />
          <label htmlFor="calculator-search-input" className="sr-only">
            Search calculators
          </label>
          <input
            id="calculator-search-input"
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            autoComplete="off"
          />
        </div>
      </form>

      {isOpen && query.trim().length > 0 && (
        <div className="search-dropdown" role="region" aria-label="Search results">
          {matches.length > 0 ? (
            matches.map((calc) => (
              <Link
                key={calc.slug}
                to={`/${calc.slug}`}
                className="search-result-item"
                onClick={() => {
                  setIsOpen(false);
                  setQuery('');
                }}
              >
                <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>{calc.name}</span>
                <span style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)' }}>
                  {calc.categoryLabel} — {calc.shortDescription}
                </span>
              </Link>
            ))
          ) : (
            <div style={{ padding: '0.85rem 1rem', color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
              No calculators matched &ldquo;{query}&rdquo;. Try percentage, age, date, time, profit,
              salary, discount, tip, average, or ratio.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
