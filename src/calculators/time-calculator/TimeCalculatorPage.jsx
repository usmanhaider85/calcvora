import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateTime } from '../../utils/calculations/time';
import { formatNumber } from '../../utils/formatting/currency';

const MODES = [
  { id: 'arithmetic', label: 'Add / Subtract Time' },
  { id: 'between', label: 'Time Between Clocks' }
];

const FAQS = [
  {
    question: 'How do I convert hours and minutes to decimal hours?',
    answer:
      'Divide the minutes by 60 (and seconds by 3,600) and add them to the hours. For example, 7 hours 45 minutes is 7 + (45 ÷ 60) = 7.75 decimal hours.'
  },
  {
    question: 'Can I calculate an overnight work shift?',
    answer:
      'Yes. In "Time Between Clocks" mode, if the end time is earlier than the start time (for example, 22:30 to 06:15) and overnight wraparound is enabled, the calculator adds 24 hours automatically.'
  }
];

export default function TimeCalculatorPage() {
  const calculator = getCalculatorBySlug('time-calculator');
  const [mode, setMode] = useState('arithmetic');
  const [operation, setOperation] = useState('add');
  const [h1, setH1] = useState('2');
  const [m1, setM1] = useState('45');
  const [s1, setS1] = useState('30');
  const [h2, setH2] = useState('1');
  const [m2, setM2] = useState('30');
  const [s2, setS2] = useState('15');

  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:30');
  const [allowOvernight, setAllowOvernight] = useState(true);

  const [output, setOutput] = useState(() =>
    calculateTime({
      mode: 'arithmetic',
      operation: 'add',
      h1: '2',
      m1: '45',
      s1: '30',
      h2: '1',
      m2: '30',
      s2: '15'
    })
  );

  const runCalc = (nextMode = mode) => {
    setOutput(
      calculateTime({
        mode: nextMode,
        operation,
        h1,
        m1,
        s1,
        h2,
        m2,
        s2,
        startTime,
        endTime,
        allowOvernight
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setMode('arithmetic');
    setOperation('add');
    setH1('2');
    setM1('45');
    setS1('30');
    setH2('1');
    setM2('30');
    setS2('15');
    setStartTime('09:00');
    setEndTime('17:30');
    setAllowOvernight(true);
    setOutput(
      calculateTime({
        mode: 'arithmetic',
        operation: 'add',
        h1: '2',
        m1: '45',
        s1: '30',
        h2: '1',
        m2: '30',
        s2: '15'
      })
    );
  };

  const pdfPayload = output.ok
    ? {
        inputs:
          mode === 'arithmetic'
            ? [
                { label: 'Operation', value: operation === 'add' ? 'Add (+)' : 'Subtract (−)' },
                { label: 'First Duration', value: `${h1}h ${m1}m ${s1}s` },
                { label: 'Second Duration', value: `${h2}h ${m2}m ${s2}s` }
              ]
            : [
                { label: 'Start Time', value: startTime },
                { label: 'End Time', value: endTime },
                { label: 'Allow Overnight', value: allowOvernight ? 'Yes' : 'No' }
              ],
        outputs: [
          { label: 'Formatted Duration (HH:MM:SS)', value: output.formatted },
          { label: 'Decimal Hours', value: `${formatNumber(output.decimalHours, 4)} hrs` },
          { label: 'Total Minutes', value: `${formatNumber(output.totalMinutes, 2)} min` },
          { label: 'Total Seconds', value: `${formatNumber(output.totalSeconds, 0)} sec` }
        ],
        formula: 'Total Seconds = (Hours × 3600) + (Minutes × 60) + Seconds'
      }
    : null;

  const copyText = output.ok
    ? `Time Calculator: ${output.formatted} (${formatNumber(output.decimalHours, 4)} decimal hours, ${formatNumber(output.totalMinutes, 2)} minutes)`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="how-to-convert-time-to-decimal-hours"
      relatedArticleTitle="How to Add Time and Convert Hours & Minutes to Decimal Hours"
      formulaSection={
        <>
          <h2>Time Calculation Formula</h2>
          <p>
            To avoid base-60 carry errors, all durations are converted into total seconds before
            addition or subtraction, then converted back into hours, minutes, and seconds:
          </p>
          <div className="formula-box">
            Total Seconds = (H × 3600) + (M × 60) + S{'\n'}
            Decimal Hours = Total Seconds ÷ 3600
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example</h2>
          <p>
            Adding <strong>2h 45m 30s</strong> and <strong>1h 30m 15s</strong>:
          </p>
          <ol>
            <li>First duration: (2 × 3600) + (45 × 60) + 30 = 9,930 seconds.</li>
            <li>Second duration: (1 × 3600) + (30 × 60) + 15 = 5,415 seconds.</li>
            <li>Sum: 15,345 seconds = <strong>04:15:45</strong> (4.2625 decimal hours).</li>
          </ol>
        </>
      }
      explanationSection={
        <>
          <h2>Add Time, Subtract Time &amp; Minutes to Hours</h2>
          <p>
            Use this <strong>hours and minutes calculator</strong> as an{' '}
            <strong>add time calculator</strong>, a <strong>subtract time calculator</strong>, or a{' '}
            <strong>time duration calculator</strong> to find hours between two times and calculate
            elapsed time. To convert <strong>minutes to hours</strong>, enter 0 hours and your
            minutes—the result panel shows decimal hours automatically.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Time Calculator</h2>
          <ol>
            <li>Choose <strong>Add / Subtract Time</strong> or <strong>Time Between Clocks</strong>.</li>
            <li>Enter hours, minutes, and seconds (or start and end clock times).</li>
            <li>Click <strong>Calculate</strong> to view HH:MM:SS, decimal hours, and total minutes.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="mode-tabs" role="tablist" aria-label="Time calculation mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`mode-tab ${mode === m.id ? 'active' : ''}`}
                onClick={() => {
                  setMode(m.id);
                  runCalc(m.id);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          {mode === 'arithmetic' ? (
            <>
              <div className="form-group">
                <label htmlFor="time-op" className="form-label">
                  Operation
                </label>
                <select
                  id="time-op"
                  className="form-control"
                  value={operation}
                  onChange={(e) => setOperation(e.target.value)}
                >
                  <option value="add">Add (+)</option>
                  <option value="subtract">Subtract (−)</option>
                </select>
              </div>

              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                First Duration
              </div>
              <div className="input-row input-row-3">
                <div className="form-group">
                  <label htmlFor="t-h1" className="form-label">
                    Hours
                  </label>
                  <input
                    id="t-h1"
                    type="number"
                    min="0"
                    className="form-control"
                    value={h1}
                    onChange={(e) => setH1(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="t-m1" className="form-label">
                    Minutes
                  </label>
                  <input
                    id="t-m1"
                    type="number"
                    min="0"
                    className="form-control"
                    value={m1}
                    onChange={(e) => setM1(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="t-s1" className="form-label">
                    Seconds
                  </label>
                  <input
                    id="t-s1"
                    type="number"
                    min="0"
                    className="form-control"
                    value={s1}
                    onChange={(e) => setS1(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                Second Duration
              </div>
              <div className="input-row input-row-3">
                <div className="form-group">
                  <label htmlFor="t-h2" className="form-label">
                    Hours
                  </label>
                  <input
                    id="t-h2"
                    type="number"
                    min="0"
                    className="form-control"
                    value={h2}
                    onChange={(e) => setH2(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="t-m2" className="form-label">
                    Minutes
                  </label>
                  <input
                    id="t-m2"
                    type="number"
                    min="0"
                    className="form-control"
                    value={m2}
                    onChange={(e) => setM2(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="t-s2" className="form-label">
                    Seconds
                  </label>
                  <input
                    id="t-s2"
                    type="number"
                    min="0"
                    className="form-control"
                    value={s2}
                    onChange={(e) => setS2(e.target.value)}
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="input-row input-row-2">
                <div className="form-group">
                  <label htmlFor="t-start" className="form-label">
                    Start Time (24h)
                  </label>
                  <input
                    id="t-start"
                    type="time"
                    className="form-control"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="t-end" className="form-label">
                    End Time (24h)
                  </label>
                  <input
                    id="t-end"
                    type="time"
                    className="form-control"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                  />
                </div>
              </div>

              <div
                className="form-group"
                style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem' }}
              >
                <input
                  id="t-overnight"
                  type="checkbox"
                  checked={allowOvernight}
                  onChange={(e) => setAllowOvernight(e.target.checked)}
                  style={{ width: '18px', height: '18px' }}
                />
                <label htmlFor="t-overnight" style={{ fontWeight: 500, cursor: 'pointer' }}>
                  Allow overnight wraparound (if end time is next day)
                </label>
              </div>
            </>
          )}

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
            <div className="result-primary-label">Duration (HH:MM:SS)</div>
            <div className="result-primary-value">{output.ok ? output.formatted : '—'}</div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Decimal Hours</span>
                <span className="result-row-value">{formatNumber(output.decimalHours, 4)} hrs</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Minutes</span>
                <span className="result-row-value">{formatNumber(output.totalMinutes, 2)} min</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Seconds</span>
                <span className="result-row-value">{formatNumber(output.totalSeconds, 0)} sec</span>
              </div>
              {output.overnight && (
                <div className="result-row">
                  <span className="result-row-label">Shift Type</span>
                  <span className="result-row-value">Overnight (+24h)</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
