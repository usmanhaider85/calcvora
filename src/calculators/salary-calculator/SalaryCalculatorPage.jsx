import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateSalary, PAY_FREQUENCIES } from '../../utils/calculations/salary';
import { SUPPORTED_CURRENCIES, formatCurrency } from '../../utils/formatting/currency';

const FAQS = [
  {
    question: 'Does this salary calculator automatically compute country-specific income taxes?',
    answer:
      'No. Statutory income tax, Social Security, National Insurance, CPP, and Medicare vary by country, state/province, and filing status. By default this tool computes gross salary; if you know your effective tax/deduction percentage, you can enter it in the optional field to estimate net take-home pay.'
  },
  {
    question: 'What is the difference between bi-weekly and semi-monthly pay?',
    answer:
      'Bi-weekly pay occurs every two weeks (26 paychecks per year in a 52-week year). Semi-monthly pay occurs twice per month (24 paychecks per year).'
  },
  {
    question: 'How do I convert annual salary to hourly or hourly to annual?',
    answer:
      'Select Annual or Hourly as the Pay Frequency, enter your pay amount and working hours per week (default 40 hours × 52 weeks = 2,080 hours), and click Calculate to see all equivalent pay periods.'
  }
];

export default function SalaryCalculatorPage() {
  const calculator = getCalculatorBySlug('salary-calculator');
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState('75000');
  const [frequency, setFrequency] = useState('annual');
  const [hoursPerWeek, setHoursPerWeek] = useState('40');
  const [daysPerWeek, setDaysPerWeek] = useState('5');
  const [weeksPerYear, setWeeksPerYear] = useState('52');
  const [deductionPercent, setDeductionPercent] = useState('0');
  const [output, setOutput] = useState(() =>
    calculateSalary({
      amount: '75000',
      frequency: 'annual',
      hoursPerWeek: '40',
      daysPerWeek: '5',
      weeksPerYear: '52',
      deductionPercent: '0'
    })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(
      calculateSalary({
        amount,
        frequency,
        hoursPerWeek,
        daysPerWeek,
        weeksPerYear,
        deductionPercent
      })
    );
  };

  const handleReset = () => {
    setCurrency('USD');
    setAmount('75000');
    setFrequency('annual');
    setHoursPerWeek('40');
    setDaysPerWeek('5');
    setWeeksPerYear('52');
    setDeductionPercent('0');
    setOutput(
      calculateSalary({
        amount: '75000',
        frequency: 'annual',
        hoursPerWeek: '40',
        daysPerWeek: '5',
        weeksPerYear: '52',
        deductionPercent: '0'
      })
    );
  };

  const hasCustomDeduction = output.ok && output.deductionPercent > 0;

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Currency', value: currency },
          {
            label: 'Input Pay (Gross)',
            value: `${formatCurrency(Number(amount), currency)} (${frequency})`
          },
          { label: 'Hours / Week', value: String(hoursPerWeek) },
          { label: 'Days / Week', value: String(daysPerWeek) },
          { label: 'Weeks / Year', value: String(weeksPerYear) },
          ...(hasCustomDeduction
            ? [{ label: 'User-Entered Deduction %', value: `${output.deductionPercent}%` }]
            : [])
        ],
        outputs: [
          { label: 'Gross Annual Salary', value: formatCurrency(output.annual, currency) },
          { label: 'Gross Monthly Salary', value: formatCurrency(output.monthly, currency) },
          { label: 'Gross Semi-Monthly Pay', value: formatCurrency(output.semimonthly, currency) },
          { label: 'Gross Bi-Weekly Pay', value: formatCurrency(output.biweekly, currency) },
          { label: 'Gross Weekly Pay', value: formatCurrency(output.weekly, currency) },
          { label: 'Gross Daily Pay', value: formatCurrency(output.daily, currency) },
          { label: 'Gross Hourly Rate', value: formatCurrency(output.hourly, currency) },
          ...(hasCustomDeduction
            ? [
                {
                  label: `Estimated Net Annual (-${output.deductionPercent}%)`,
                  value: formatCurrency(output.netAnnual, currency)
                },
                {
                  label: `Estimated Net Monthly (-${output.deductionPercent}%)`,
                  value: formatCurrency(output.netMonthly, currency)
                }
              ]
            : [])
        ],
        formula: 'Annual = Hourly × (Hours/Week × Weeks/Year); Monthly = Annual ÷ 12'
      }
    : null;

  const copyText = output.ok
    ? `Salary Calculator (${currency}): Gross Annual = ${formatCurrency(output.annual, currency)} | Monthly = ${formatCurrency(output.monthly, currency)} | Hourly = ${formatCurrency(output.hourly, currency)}${hasCustomDeduction ? ` | Est. Net Annual (-${output.deductionPercent}%) = ${formatCurrency(output.netAnnual, currency)}` : ''}`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="hourly-to-annual-salary-conversion-guide"
      relatedArticleTitle="Hourly to Annual Salary Conversion Guide (US, UK, Canada & Australia)"
      formulaSection={
        <>
          <h2>Salary Conversion Formulas</h2>
          <div className="formula-box">
            Annual Salary = Hourly Rate × Hours per Week × Weeks per Year{'\n'}
            Monthly Salary = Annual Salary ÷ 12{'\n'}
            Bi-Weekly Pay = Annual Salary ÷ (Weeks per Year ÷ 2){'\n'}
            Salary per Hour = Annual Salary ÷ (Hours per Week × Weeks per Year)
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example</h2>
          <p>
            Converting an annual salary of <strong>$75,000</strong> assuming a standard{' '}
            <strong>40-hour week</strong> and <strong>52 weeks per year</strong> (2,080 hours):
          </p>
          <ul>
            <li>Hourly Rate: $75,000 ÷ 2,080 = <strong>$36.06 / hr</strong></li>
            <li>Monthly Salary: $75,000 ÷ 12 = <strong>$6,250.00 / mo</strong></li>
            <li>Bi-Weekly Pay: $75,000 ÷ 26 = <strong>$2,884.62</strong></li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>Gross Salary vs. Estimated Net Take-Home Pay</h2>
          <p>
            Use this tool as an <strong>annual salary to hourly calculator</strong>,{' '}
            <strong>hourly to annual salary calculator</strong>,{' '}
            <strong>weekly salary to annual calculator</strong>, or{' '}
            <strong>monthly salary calculator</strong>. If you want an approximate{' '}
            <strong>net salary</strong> or <strong>take home pay</strong> estimate using your own
            effective deduction percentage, enter it in the optional deduction field. Because tax
            brackets differ across the US, UK, Canada, and Australia, statutory tax rules are not
            auto-applied.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Salary Calculator</h2>
          <ol>
            <li>Choose your currency (USD, GBP, CAD, or AUD) and current pay frequency.</li>
            <li>Enter your gross pay amount and customize hours/days/weeks if needed.</li>
            <li>Optionally enter your estimated effective tax/deduction percentage (leave at 0% for gross pay).</li>
            <li>Click <strong>Calculate</strong> to compare hourly, weekly, monthly, and annual pay.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="sal-currency" className="form-label">
                Currency
              </label>
              <select
                id="sal-currency"
                className="form-control"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="sal-freq" className="form-label">
                Pay Frequency
              </label>
              <select
                id="sal-freq"
                className="form-control"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
              >
                {PAY_FREQUENCIES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="sal-amount" className="form-label">
                Gross Pay Amount
              </label>
              <input
                id="sal-amount"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="sal-deduction" className="form-label">
                Est. Deduction % <span className="form-hint">(optional, user-entered)</span>
              </label>
              <input
                id="sal-deduction"
                type="number"
                step="any"
                min="0"
                max="99"
                className="form-control"
                value={deductionPercent}
                onChange={(e) => setDeductionPercent(e.target.value)}
              />
            </div>
          </div>

          <div className="input-row input-row-3">
            <div className="form-group">
              <label htmlFor="sal-hpw" className="form-label">
                Hours / Week
              </label>
              <input
                id="sal-hpw"
                type="number"
                step="any"
                min="1"
                max="168"
                className="form-control"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="sal-dpw" className="form-label">
                Days / Week
              </label>
              <input
                id="sal-dpw"
                type="number"
                step="any"
                min="1"
                max="7"
                className="form-control"
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="sal-wpy" className="form-label">
                Weeks / Year
              </label>
              <input
                id="sal-wpy"
                type="number"
                step="any"
                min="1"
                max="53"
                className="form-control"
                value={weeksPerYear}
                onChange={(e) => setWeeksPerYear(e.target.value)}
              />
            </div>
          </div>

          {!output.ok && (
            <div className="alert alert-error" role="alert">
              {output.error}
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="submit" className="btn btn-primary">
              Calculate
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        <div className="result-panel" aria-live="polite">
          <div className="result-primary-box">
            <div className="result-primary-label">
              {hasCustomDeduction
                ? `Estimated Net Annual (-${output.deductionPercent}%)`
                : 'Gross Annual Salary'}
            </div>
            <div className="result-primary-value">
              {output.ok
                ? formatCurrency(hasCustomDeduction ? output.netAnnual : output.annual, currency)
                : '—'}
            </div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Gross Annual</span>
                <span className="result-row-value">{formatCurrency(output.annual, currency)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Monthly</span>
                <span className="result-row-value">
                  {formatCurrency(
                    hasCustomDeduction ? output.netMonthly : output.monthly,
                    currency
                  )}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Semi-Monthly (24/yr)</span>
                <span className="result-row-value">
                  {formatCurrency(output.semimonthly, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Bi-Weekly</span>
                <span className="result-row-value">
                  {formatCurrency(
                    hasCustomDeduction ? output.netBiweekly : output.biweekly,
                    currency
                  )}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Weekly</span>
                <span className="result-row-value">
                  {formatCurrency(hasCustomDeduction ? output.netWeekly : output.weekly, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Daily</span>
                <span className="result-row-value">{formatCurrency(output.daily, currency)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Hourly</span>
                <span className="result-row-value">
                  {formatCurrency(hasCustomDeduction ? output.netHourly : output.hourly, currency)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
