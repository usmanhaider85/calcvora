import { validateNumber } from '../validation/validators';

export const PAY_FREQUENCIES = [
  { id: 'hourly', label: 'Hourly' },
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'biweekly', label: 'Bi-Weekly (Every 2 Weeks)' },
  { id: 'semimonthly', label: 'Semi-Monthly (24/yr)' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'annual', label: 'Annual' }
];

export function calculateSalary({
  amount,
  frequency = 'annual',
  hoursPerWeek = 40,
  daysPerWeek = 5,
  weeksPerYear = 52,
  deductionPercent = 0
}) {
  const amtCheck = validateNumber(amount, { label: 'Pay amount', min: 0 });
  if (!amtCheck.valid) return { ok: false, error: amtCheck.error };

  const hpwCheck = validateNumber(hoursPerWeek, { label: 'Hours per week', min: 1, max: 168 });
  if (!hpwCheck.valid) return { ok: false, error: hpwCheck.error };

  const dpwCheck = validateNumber(daysPerWeek, { label: 'Days per week', min: 1, max: 7 });
  if (!dpwCheck.valid) return { ok: false, error: dpwCheck.error };

  const wpyCheck = validateNumber(weeksPerYear, { label: 'Weeks per year', min: 1, max: 53 });
  if (!wpyCheck.valid) return { ok: false, error: wpyCheck.error };

  const dedCheck = validateNumber(deductionPercent, {
    label: 'Estimated deduction (%)',
    min: 0,
    max: 99
  });
  if (!dedCheck.valid) return { ok: false, error: dedCheck.error };

  const val = amtCheck.value;
  const hpw = hpwCheck.value;
  const dpw = dpwCheck.value;
  const wpy = wpyCheck.value;
  const ded = dedCheck.value;
  const hoursPerYear = hpw * wpy;
  const daysPerYear = dpw * wpy;

  let annual = 0;
  switch (frequency) {
    case 'hourly':
      annual = val * hoursPerYear;
      break;
    case 'daily':
      annual = val * daysPerYear;
      break;
    case 'weekly':
      annual = val * wpy;
      break;
    case 'biweekly':
      annual = val * (wpy / 2);
      break;
    case 'semimonthly':
      annual = val * 24;
      break;
    case 'monthly':
      annual = val * 12;
      break;
    case 'annual':
      annual = val;
      break;
    default:
      return { ok: false, error: 'Unsupported pay frequency.' };
  }

  const netMultiplier = 1 - ded / 100;

  return {
    ok: true,
    hourly: annual / hoursPerYear,
    daily: annual / daysPerYear,
    weekly: annual / wpy,
    biweekly: annual / (wpy / 2),
    semimonthly: annual / 24,
    monthly: annual / 12,
    annual,
    deductionPercent: ded,
    netAnnual: annual * netMultiplier,
    netMonthly: (annual / 12) * netMultiplier,
    netBiweekly: (annual / (wpy / 2)) * netMultiplier,
    netWeekly: (annual / wpy) * netMultiplier,
    netHourly: (annual / hoursPerYear) * netMultiplier,
    hoursPerYear,
    daysPerYear
  };
}
