import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import IconResolver from '../IconResolver';

export default function CalculatorCard({ calculator }) {
  return (
    <Link
      to={`/${calculator.slug}`}
      className="card card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        textDecoration: 'none',
        color: 'inherit',
        height: '100%'
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '0.85rem'
          }}
        >
          <span className="calc-card-icon">
            <IconResolver name={calculator.icon} size={22} />
          </span>
          <span className="badge">{calculator.categoryLabel}</span>
        </div>

        <h3 style={{ marginBottom: '0.45rem', fontSize: '1.1rem' }}>{calculator.name}</h3>
        <p
          style={{
            color: 'var(--color-text-muted)',
            fontSize: '0.92rem',
            marginBottom: '1rem'
          }}
        >
          {calculator.shortDescription}
        </p>
      </div>

      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          fontWeight: 600,
          fontSize: '0.9rem',
          color: 'var(--color-primary)'
        }}
      >
        Open Calculator <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
