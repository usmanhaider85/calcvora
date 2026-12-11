import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateDateDifference } from '../../utils/calculations/dateDifference';
import { formatNumber } from '../../utils/formatting/currency';

const FAQS = [
  {
    question: 'What does "Include end date" mean?',
    answer:
      'By default, date difference counts the span between two dates (e.g., Jan 1 to Jan 2 is 1 day). Checking "Include end date" adds 1 day so both the start and end dates are counted—useful for hotel nights, PTO, or project sprints.'
  },
  {
    question: 'How are business days calculated?',
    answer:
      'Business days count Monday through Friday between the start and end dates, excluding Saturdays and Sundays. Public holidays are not excluded because they vary by country and region.'
  }
];

export default function DateDifferenceCalculatorPage() {
  const calculator = getCalculatorBySlug('date-difference-calculator');
  const [startDateStr, setStartDateStr] = useState('2026-01-01');
  const [endDateStr, setEndDateStr] = useState('2026-12-31');
  const [includeEndDate, setIncludeEndDate] = useState(false);
  const [output, setOutput] = useState(() =>
    calculateDateDifference({
      startDateStr: '2026-01-01',
      endDateStr: '2026-12-31',
      includeEndDate: false
    })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(calculateDateDifference({ startDateStr, endDateStr, includeEndDate }));
  };

  const handleReset = () => {
    setStartDateStr('2026-01-01');
    setEndDateStr('2026-12-31');
    setIncludeEndDate(false);
    setOutput(
      calculateDateDifference({
        startDateStr: '2026-01-01',
        endDateStr: '2026-12-31',
        includeEndDate: false
      })
    );
  };

  const primaryText = output.ok ? `${formatNumber(output.totalDays, 0)} days` : '—';

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Start Date', value: startDateStr },
          { label: 'End Date', value: endDateStr },
          { label: 'Include End Date', value: includeEndDate ? 'Yes (+1 day)' : 'No' }
        ],
        outputs: [
          { label: 'Total Calendar Days', value: primaryText },
          {
            label: 'Calendar Breakdown',
            value: `${output.years} yrs, ${output.months} mos, ${output.days} days`
          },
          {
            label: 'Weeks',
            value: `${formatNumber(output.weeks, 0)} wks, ${output.remainingDaysAfterWeeks} days`
          },
          { label: 'Business Days (Mon–Fri)', value: formatNumber(output.businessDays, 0) },
          { label: 'Weekend Days (Sat–Sun)', value: formatNumber(output.weekendDays, 0) }
        ],
        formula: 'Total Days = |EndUTC − StartUTC| ÷ 86,400,000 (+1 if inclusive)'
      }
    : null;

  const copyText = output.ok
    ? `Date Difference (${startDateStr} to ${endDateStr}): ${primaryText} (${output.businessDays} business days, ${output.weekendDays} weekend days)`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="counting-days-and-business-days-between-dates"
      relatedArticleTitle="Counting Calendar Days vs. Business Days Between Dates"
      formulaSection={
        <>
          <h2>Date Difference Formula</h2>
          <p>
            To avoid daylight-saving-time hour shifts, both dates are normalized to UTC midnight
            before subtracting:
          </p>
          <div className="formula-box">
            Total Days = |EndDate(UTC) − StartDate(UTC)| ÷ 86,400,000 ms (+1 if inclusive)
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example</h2>
          <p>
            From Monday <strong>2026-01-05</strong> to Monday <strong>2026-01-12</strong> (exclusive
            of end date):
          </p>
          <ul>
            <li>Total days: 7 days (1 full week)</li>
            <li>Business days (Mon–Fri): 5 days</li>
            <li>Weekend days (Sat–Sun): 2 days</li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>Days, Weeks, Months, Years &amp; Working Days Between Dates</h2>
          <p>
            Use this <strong>date duration calculator</strong> to count{' '}
            <strong>days between dates</strong>, check <strong>weeks between two dates</strong>,
            measure <strong>months and years between two dates</strong>, or find{' '}
            <strong>working days between two dates</strong> (Monday–Friday). You can also enter
            today&rsquo;s date and a future deadline to see how many days until a date.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Date Difference Calculator</h2>
          <ol>
            <li>Select the Start Date and End Date.</li>
            <li>Check <strong>Include end date</strong> if you want both dates counted (+1 day).</li>
            <li>Click <strong>Calculate</strong> to see total days, weeks, months, years, and working days.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="dd-start" className="form-label">
                Start Date
              </label>
              <input
                id="dd-start"
                type="date"
                className="form-control"
                value={startDateStr}
                onChange={(e) => setStartDateStr(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="dd-end" className="form-label">
                End Date
              </label>
              <input
                id="dd-end"
                type="date"
                className="form-control"
                value={endDateStr}
                onChange={(e) => setEndDateStr(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem' }}>
            <input
              id="dd-inclusive"
              type="checkbox"
              checked={includeEndDate}
              onChange={(e) => setIncludeEndDate(e.target.checked)}
              style={{ width: '18px', height: '18px' }}
            />
            <label htmlFor="dd-inclusive" style={{ fontWeight: 500, cursor: 'pointer' }}>
              Include end date in calculation (+1 day)
            </label>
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
            <div className="result-primary-label">Total Duration</div>
            <div className="result-primary-value">{primaryText}</div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Calendar Breakdown</span>
                <span className="result-row-value">
                  {output.years} yrs, {output.months} mos, {output.days} days
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Weeks</span>
                <span className="result-row-value">
                  {formatNumber(output.weeks, 0)} wks, {output.remainingDaysAfterWeeks} days
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Business Days (Mon–Fri)</span>
                <span className="result-row-value">{formatNumber(output.businessDays, 0)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Weekend Days (Sat–Sun)</span>
                <span className="result-row-value">{formatNumber(output.weekendDays, 0)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Hours</span>
                <span className="result-row-value">{formatNumber(output.totalHours, 0)} hrs</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
