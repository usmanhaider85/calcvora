import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateAge } from '../../utils/calculations/age';
import { formatNumber } from '../../utils/formatting/currency';
import { formatISODate } from '../../utils/validation/validators';

const FAQS = [
  {
    question: 'How does the Age Calculator handle leap years?',
    answer:
      'It accounts for actual calendar month lengths and leap years (including February 29). If someone is born on February 29, the next birthday in a non-leap year is aligned to February 28 for countdown purposes.'
  },
  {
    question: 'Can I calculate my age on a future or past date?',
    answer:
      'Yes. Change the Target Date field to any date on or after your Date of Birth to see your exact age on that specific day.'
  },
  {
    question: 'Are total hours and weeks exact?',
    answer:
      'Total days are calculated from exact UTC calendar dates, and total hours equal total days multiplied by 24.'
  }
];

const TODAY_ISO = formatISODate(new Date());

export default function AgeCalculatorPage() {
  const calculator = getCalculatorBySlug('age-calculator');
  const [birthDateStr, setBirthDateStr] = useState('1995-06-15');
  const [targetDateStr, setTargetDateStr] = useState(TODAY_ISO);
  const [output, setOutput] = useState(() =>
    calculateAge({ birthDateStr: '1995-06-15', targetDateStr: TODAY_ISO })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(calculateAge({ birthDateStr, targetDateStr }));
  };

  const handleReset = () => {
    setBirthDateStr('1995-06-15');
    setTargetDateStr(TODAY_ISO);
    setOutput(calculateAge({ birthDateStr: '1995-06-15', targetDateStr: TODAY_ISO }));
  };

  const primaryText = output.ok
    ? `${output.years} yrs, ${output.months} mos, ${output.days} days`
    : '—';

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Date of Birth', value: birthDateStr },
          { label: 'Target Date', value: targetDateStr }
        ],
        outputs: [
          { label: 'Exact Age', value: primaryText },
          { label: 'Total Months', value: formatNumber(output.totalMonths, 0) },
          {
            label: 'Total Weeks',
            value: `${formatNumber(output.totalWeeks, 0)} wks, ${output.remainingWeekDays} days`
          },
          { label: 'Total Days', value: formatNumber(output.totalDays, 0) },
          { label: 'Total Hours', value: formatNumber(output.totalHours, 0) },
          {
            label: 'Next Birthday',
            value: `${output.nextBirthdayISO} (in ${output.daysUntilNextBirthday} days)`
          }
        ],
        formula: 'Exact calendar difference accounting for month lengths and leap years'
      }
    : null;

  const copyText = output.ok
    ? `Age Calculator (${birthDateStr} to ${targetDateStr}): ${primaryText} | Total Days: ${formatNumber(output.totalDays, 0)} | Next Birthday in ${output.daysUntilNextBirthday} days`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="how-chronological-age-is-calculated"
      relatedArticleTitle="How Chronological Age Is Calculated Across Leap Years and Months"
      formulaSection={
        <>
          <h2>How Chronological Age Is Calculated</h2>
          <p>
            Chronological age subtracts the birth year, month, and day from the target date. When
            the target day of the month is smaller than the birth day, the calculator borrows the
            exact number of days from the preceding calendar month.
          </p>
          <div className="formula-box">
            Years = TargetYear − BirthYear (adjusted if TargetMonth/Day &lt; BirthMonth/Day){'\n'}
            Total Days = (TargetUTC − BirthUTC) ÷ 86,400,000 ms
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example</h2>
          <p>
            For someone born on <strong>1995-06-15</strong> measured on <strong>2026-12-10</strong>:
          </p>
          <ul>
            <li>Years: 2026 − 1995 = 31 years</li>
            <li>Months: December (12) − June (6) = 6 months, minus 1 borrowed month = 5 months</li>
            <li>Days: 10 − 15 + 30 (November has 30 days) = 25 days</li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>Exact Age in Years, Months &amp; Days</h2>
          <p>
            Whether you are asking &ldquo;how old am I&rdquo; today or need an{' '}
            <strong>age calculator between two dates</strong>, this{' '}
            <strong>age calculator by date of birth</strong> computes your exact age in years,
            months, and days, plus your <strong>age in days</strong> and{' '}
            <strong>age in months</strong>—ideal for school cutoffs, retirement planning, and
            milestones.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Age Calculator</h2>
          <ol>
            <li>Enter your Date of Birth in the first date field.</li>
            <li>Keep today&rsquo;s date or choose any target date to calculate age between two dates.</li>
            <li>Click <strong>Calculate</strong> to view years, months, days, weeks, and hours.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="age-birth" className="form-label">
                Date of Birth
              </label>
              <input
                id="age-birth"
                type="date"
                className="form-control"
                value={birthDateStr}
                onChange={(e) => setBirthDateStr(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="age-target" className="form-label">
                Age at Date
              </label>
              <input
                id="age-target"
                type="date"
                className="form-control"
                value={targetDateStr}
                onChange={(e) => setTargetDateStr(e.target.value)}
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
            <div className="result-primary-label">Exact Age</div>
            <div className="result-primary-value">{primaryText}</div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Total Months</span>
                <span className="result-row-value">{formatNumber(output.totalMonths, 0)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Weeks</span>
                <span className="result-row-value">
                  {formatNumber(output.totalWeeks, 0)} wks, {output.remainingWeekDays} days
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Days</span>
                <span className="result-row-value">{formatNumber(output.totalDays, 0)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Hours</span>
                <span className="result-row-value">{formatNumber(output.totalHours, 0)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Next Birthday</span>
                <span className="result-row-value">
                  {output.nextBirthdayISO} ({output.daysUntilNextBirthday} days)
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
