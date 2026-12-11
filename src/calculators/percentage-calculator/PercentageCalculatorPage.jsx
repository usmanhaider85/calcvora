import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculatePercentage } from '../../utils/calculations/percentage';
import { formatNumber, formatPercent } from '../../utils/formatting/currency';

const MODES = [
  { id: 'of', label: 'X% of Y' },
  { id: 'whatPercent', label: 'X is what % of Y' },
  { id: 'change', label: '% Change' },
  { id: 'difference', label: '% Difference' }
];

const FAQS = [
  {
    question: 'How do I calculate percentage of a number?',
    answer:
      'Divide the percentage by 100 to convert it into a decimal, then multiply by the base number. For example, to solve "what is 15 percent of 200", compute (15 ÷ 100) × 200 = 30.'
  },
  {
    question: 'How does the percentage increase and decrease calculator work?',
    answer:
      'Select the % Change tab, enter your initial value and final value, and click Calculate. The tool subtracts the initial value from the final value, divides by |Initial|, and multiplies by 100 to report a percentage increase or percentage decrease.'
  },
  {
    question: 'What is the difference between percentage change and percentage difference?',
    answer:
      'Percentage change measures directional growth or decline from a starting value to an ending value. Percentage difference compares two symmetric values without treating either as the baseline, dividing |A − B| by their average.'
  }
];

export default function PercentageCalculatorPage() {
  const calculator = getCalculatorBySlug('percentage-calculator');
  const [mode, setMode] = useState('of');
  const [valueA, setValueA] = useState('15');
  const [valueB, setValueB] = useState('200');
  const [output, setOutput] = useState(() =>
    calculatePercentage({ mode: 'of', valueA: '15', valueB: '200' })
  );

  const runCalc = (nextMode = mode, nextA = valueA, nextB = valueB) => {
    setOutput(calculatePercentage({ mode: nextMode, valueA: nextA, valueB: nextB }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setMode('of');
    setValueA('15');
    setValueB('200');
    setOutput(calculatePercentage({ mode: 'of', valueA: '15', valueB: '200' }));
  };

  const labels =
    mode === 'of'
      ? { a: 'Percentage (%)', b: 'Base Value' }
      : mode === 'whatPercent'
        ? { a: 'Part Value (X)', b: 'Whole Value (Y)' }
        : mode === 'change'
          ? { a: 'Initial Value', b: 'Final Value' }
          : { a: 'Value A', b: 'Value B' };

  const primaryDisplay = output.ok
    ? output.mode === 'of'
      ? formatNumber(output.result, 6)
      : formatPercent(output.result, 4)
    : '—';

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Calculation Mode', value: MODES.find((m) => m.id === mode)?.label || mode },
          { label: labels.a, value: String(valueA) },
          { label: labels.b, value: String(valueB) }
        ],
        outputs: [
          { label: 'Result', value: primaryDisplay },
          ...(output.mode === 'change' || output.mode === 'difference'
            ? [{ label: 'Absolute Difference', value: formatNumber(output.difference, 4) }]
            : []),
          ...(output.mode === 'change' ? [{ label: 'Direction', value: output.direction }] : [])
        ],
        formula: output.formula
      }
    : null;

  const copyText = output.ok
    ? `Percentage Calculator (${MODES.find((m) => m.id === mode)?.label}): Result = ${primaryDisplay}\nFormula: ${output.formula}`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="how-to-calculate-percentages-easily"
      relatedArticleTitle="How to Calculate Percentages, Increases, and Ratios Easily"
      formulaSection={
        <>
          <h2>Percentage Formulas Explained</h2>
          <p>
            Use this online percent calculator to calculate percentage values across four standard
            formulas:
          </p>
          <div className="formula-box">
            1. X% of Y = (X ÷ 100) × Y{'\n'}
            2. X is what % of Y = (X ÷ Y) × 100{'\n'}
            3. % Change = ((Final − Initial) ÷ |Initial|) × 100{'\n'}
            4. % Difference = (|A − B| ÷ ((|A| + |B|) ÷ 2)) × 100
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Examples</h2>
          <p>
            Suppose a product costs <strong>80</strong> last month and <strong>100</strong> this
            month. Using the percentage change calculator:
          </p>
          <ol>
            <li>Subtract initial from final: 100 − 80 = 20.</li>
            <li>Divide by the initial value: 20 ÷ 80 = 0.25.</li>
            <li>Multiply by 100: 0.25 × 100 = <strong>25% Increase</strong>.</li>
          </ol>
        </>
      }
      explanationSection={
        <>
          <h2>Percentage of a Number, Change, and Difference</h2>
          <p>
            Whether you need a quick <strong>percentage of a number calculator</strong> for what is X
            percent of Y, a <strong>percentage increase calculator</strong> for revenue growth, a{' '}
            <strong>percentage decrease calculator</strong> for price drops, or a{' '}
            <strong>percentage difference calculator</strong> to compare two measurements symmetrically,
            every mode displays step-by-step math so you can verify each result.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Percentage Calculator</h2>
          <ol>
            <li>Select one of the four modes: X% of Y, X is what % of Y, % Change, or % Difference.</li>
            <li>Enter your two numbers in the input fields.</li>
            <li>Click <strong>Calculate</strong> to view the answer, formula, and steps.</li>
            <li>Use <strong>Copy Results</strong> or <strong>Export PDF</strong> to save your calculation.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="mode-tabs" role="tablist" aria-label="Percentage calculation mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`mode-tab ${mode === m.id ? 'active' : ''}`}
                onClick={() => {
                  setMode(m.id);
                  runCalc(m.id, valueA, valueB);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="pct-a" className="form-label">
                {labels.a}
              </label>
              <input
                id="pct-a"
                type="number"
                step="any"
                className="form-control"
                value={valueA}
                onChange={(e) => setValueA(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="pct-b" className="form-label">
                {labels.b}
              </label>
              <input
                id="pct-b"
                type="number"
                step="any"
                className="form-control"
                value={valueB}
                onChange={(e) => setValueB(e.target.value)}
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
            <div className="result-primary-label">Calculated Result</div>
            <div className="result-primary-value">{primaryDisplay}</div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              {(output.mode === 'change' || output.mode === 'difference') && (
                <div className="result-row">
                  <span className="result-row-label">Absolute Difference</span>
                  <span className="result-row-value">{formatNumber(output.difference, 4)}</span>
                </div>
              )}
              {output.mode === 'change' && (
                <div className="result-row">
                  <span className="result-row-label">Direction</span>
                  <span className="result-row-value">{output.direction}</span>
                </div>
              )}
              <div className="result-row">
                <span className="result-row-label">Formula</span>
                <span
                  className="result-row-value"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}
                >
                  {output.formula}
                </span>
              </div>
              <div style={{ marginTop: '0.5rem' }}>
                <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '0.35rem' }}>
                  Step-by-Step
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.9rem' }}>
                  {output.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
