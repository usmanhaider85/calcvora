export const SUPPORTED_CURRENCIES = [
  { code: 'USD', symbol: '$', label: 'USD ($)', locale: 'en-US' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)', locale: 'en-GB' },
  { code: 'CAD', symbol: 'CA$', label: 'CAD (CA$)', locale: 'en-CA' },
  { code: 'AUD', symbol: 'A$', label: 'AUD (A$)', locale: 'en-AU' }
];

const CURRENCY_MAP = Object.fromEntries(SUPPORTED_CURRENCIES.map((c) => [c.code, c]));

export function getCurrencyMeta(code = 'USD') {
  return CURRENCY_MAP[code] || CURRENCY_MAP.USD;
}

export function formatCurrency(value, currencyCode = 'USD', maximumFractionDigits = 2) {
  if (!Number.isFinite(value)) return '—';
  const meta = getCurrencyMeta(currencyCode);
  return new Intl.NumberFormat(meta.locale, {
    style: 'currency',
    currency: meta.code,
    minimumFractionDigits: 2,
    maximumFractionDigits
  }).format(value);
}

export function formatNumber(value, maximumFractionDigits = 4) {
  if (!Number.isFinite(value)) return '—';
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits
  }).format(value);
}

export function formatPercent(value, maximumFractionDigits = 2) {
  if (!Number.isFinite(value)) return '—';
  return `${formatNumber(value, maximumFractionDigits)}%`;
}
