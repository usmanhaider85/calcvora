export function parseNumberInput(raw) {
  if (raw === '' || raw === null || raw === undefined) {
    return { valid: false, value: NaN, error: 'Please enter a value.' };
  }
  const num = typeof raw === 'number' ? raw : Number(String(raw).trim().replace(/,/g, ''));
  if (!Number.isFinite(num)) {
    return { valid: false, value: NaN, error: 'Please enter a valid number.' };
  }
  return { valid: true, value: num, error: null };
}

export function validateNumber(
  raw,
  { label = 'Value', min = -Infinity, max = Infinity, allowZero = true, integer = false } = {}
) {
  const parsed = parseNumberInput(raw);
  if (!parsed.valid) {
    return { valid: false, value: NaN, error: `${label}: ${parsed.error}` };
  }
  const { value } = parsed;
  if (!allowZero && value === 0) {
    return { valid: false, value, error: `${label} cannot be zero.` };
  }
  if (value < min) {
    return { valid: false, value, error: `${label} must be at least ${min}.` };
  }
  if (value > max) {
    return { valid: false, value, error: `${label} must be at most ${max}.` };
  }
  if (integer && !Number.isInteger(value)) {
    return { valid: false, value, error: `${label} must be a whole number.` };
  }
  return { valid: true, value, error: null };
}

export function parseISODate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') {
    return null;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const d = new Date(Date.UTC(year, month - 1, day));
  if (
    d.getUTCFullYear() !== year ||
    d.getUTCMonth() !== month - 1 ||
    d.getUTCDate() !== day
  ) {
    return null;
  }
  return d;
}

export function formatISODate(date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
