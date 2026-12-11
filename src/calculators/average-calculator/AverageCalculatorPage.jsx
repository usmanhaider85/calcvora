import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateAverage, calculateWeightedAverage } from '../../utils/calculations/average';
import { formatNumber } from '../../utils/formatting/currency';

const MODES = [
  { id: 'standard', label: 'Arithmetic Mean & Stats' },
  { id: 'weighted', label: 'Weighted Average' }
];

const DEFAULT_DATASET = '12, 18, 20, 20, 25, 31, 42';
const DEFAULT_WEIGHTED = '88, 20\n92, 30\n79, 50';

const FAQS = [
  {
    question: 'How to calculate average (arithmetic mean) with steps?',
    answer:
      'Add all the numbers together to find the sum, then divide by the total count of numbers. This average calculator with steps displays both the sum, count, and division step automatically.'
  },
  {
    question: 'When should I use the weighted average calculator?',
    answer:
      'Use weighted average when some items count more than others—such as calculating an average grade where exams carry 50% weight and homework carries 20%, or computing average percentages across different sample sizes.'
  },
  {
    question: 'When should I use the median instead of the mean?',
    answer:
      'Use the median when your dataset has extreme outliers (such as home prices or salaries), because a few very large or very small numbers can skew the arithmetic mean.'
  }
];

export default function AverageCalculatorPage() {
  const calculator = getCalculatorBySlug('average-calculator');
  const [mode, setMode] = useState('standard');
  const [rawText, setRawText] = useState(DEFAULT_DATASET);
  const [weightedText, setWeightedText] = useState(DEFAULT_WEIGHTED);
  const [output, setOutput] = useState(() => calculateAverage(DEFAULT_DATASET));

  const runCalc = (nextMode = mode) => {
    setOutput(
      nextMode === 'weighted' ? calculateWeightedAverage(weightedText) : calculateAverage(rawText)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setMode('standard');
    setRawText(DEFAULT_DATASET);
    setWeightedText(DEFAULT_WEIGHTED);
    setOutput(calculateAverage(DEFAULT_DATASET));
  };

  const modeLabel =
    output.ok && output.mode === 'standard' && output.modes.length > 0
      ? `${output.modes.join(', ')} (×${output.modeFrequency})`
      : 'None (all values unique)';

  const primaryValue = !output.ok
    ? '—'
    : output.mode === 'weighted'
      ? formatNumber(output.weightedMean, 4)
      : formatNumber(output.mean, 4);

  const pdfPayload = output.ok
    ? output.mode === 'weighted'
      ? {
          inputs: [{ label: 'Value, Weight Pairs', value: weightedText.replace(/\n/g, ' | ') }],
          outputs: [
            { label: 'Weighted Average', value: formatNumber(output.weightedMean, 4) },
            { label: 'Weighted Sum', value: formatNumber(output.weightedSum, 4) },
            { label: 'Total Weight', value: formatNumber(output.totalWeight, 4) },
            { label: 'Items Count', value: formatNumber(output.count, 0) }
          ],
          formula: 'Weighted Average = Σ(Value × Weight) ÷ Σ(Weight)'
        }
      : {
          inputs: [{ label: 'Dataset', value: rawText.trim() }],
          outputs: [
            { label: 'Arithmetic Mean (Average)', value: formatNumber(output.mean, 4) },
            { label: 'Median', value: formatNumber(output.median, 4) },
            { label: 'Mode', value: modeLabel },
            { label: 'Count', value: formatNumber(output.count, 0) },
            { label: 'Sum', value: formatNumber(output.sum, 4) },
            {
              label: 'Min / Max',
              value: `${formatNumber(output.min, 4)} / ${formatNumber(output.max, 4)}`
            },
            { label: 'Range', value: formatNumber(output.range, 4) },
            { label: 'Population Std Dev', value: formatNumber(output.populationStdDev, 4) }
          ],
          formula: 'Mean = Sum ÷ Count'
        }
    : null;

  const copyText = output.ok
    ? output.mode === 'weighted'
      ? `Weighted Average Calculator: Weighted Mean = ${formatNumber(output.weightedMean, 4)} (Weighted Sum ${formatNumber(output.weightedSum, 4)} ÷ Total Weight ${formatNumber(output.totalWeight, 4)})`
      : `Average Calculator: Mean = ${formatNumber(output.mean, 4)}, Median = ${formatNumber(output.median, 4)}, Mode = ${modeLabel}, Sum = ${formatNumber(output.sum, 4)}, Count = ${output.count}`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="mean-median-and-mode-when-to-use-each"
      relatedArticleTitle="Mean, Median, and Mode: Which Average Should You Use?"
      formulaSection={
        <>
          <h2>Arithmetic Mean &amp; Weighted Average Formulas</h2>
          <div className="formula-box">
            Arithmetic Mean = (x₁ + x₂ + ... + xₙ) ÷ n{'\n'}
            Weighted Average = Σ(Valueᵢ × Weightᵢ) ÷ Σ(Weightᵢ){'\n'}
            Median = Middle value of sorted list | Range = Max − Min
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example (Average Grade &amp; Numbers)</h2>
          <p>
            For the dataset <strong>12, 18, 20, 20, 25, 31, 42</strong>:
          </p>
          <ul>
            <li>Sum = 168, Count = 7</li>
            <li>Arithmetic Mean = 168 ÷ 7 = <strong>24</strong></li>
            <li>Median (4th sorted value) = <strong>20</strong> | Mode = <strong>20</strong></li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>Mean, Weighted Average, Grades &amp; Average Percentages</h2>
          <p>
            Use this tool as a <strong>mean calculator</strong> for lists of numbers, an{' '}
            <strong>average grade calculator</strong> or <strong>average percentage calculator</strong>{' '}
            using the <strong>Weighted Average</strong> tab, or an{' '}
            <strong>average calculator with steps</strong> to verify homework and business metrics.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Average Calculator</h2>
          <ol>
            <li>Select <strong>Arithmetic Mean &amp; Stats</strong> or <strong>Weighted Average</strong>.</li>
            <li>Enter numbers separated by commas/spaces (or <code>Value, Weight</code> pairs per line).</li>
            <li>Click <strong>Calculate</strong> to see the average, median, mode, and step-by-step math.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="mode-tabs" role="tablist" aria-label="Average calculation mode">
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

          {mode === 'standard' ? (
            <div className="form-group">
              <label htmlFor="avg-input" className="form-label">
                Enter Numbers
                <span className="form-hint">Separate with commas, spaces, or new lines</span>
              </label>
              <textarea
                id="avg-input"
                rows={5}
                className="form-control"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder="e.g., 10, 20, 30, 40"
              />
            </div>
          ) : (
            <div className="form-group">
              <label htmlFor="avg-weighted-input" className="form-label">
                Enter Value &amp; Weight Pairs
                <span className="form-hint">One pair per line: Value, Weight (e.g., 88, 20)</span>
              </label>
              <textarea
                id="avg-weighted-input"
                rows={5}
                className="form-control"
                value={weightedText}
                onChange={(e) => setWeightedText(e.target.value)}
                placeholder={'88, 20\n92, 30\n79, 50'}
              />
            </div>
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
            <div className="result-primary-label">
              {output.ok && output.mode === 'weighted'
                ? 'Weighted Average'
                : 'Arithmetic Mean (Average)'}
            </div>
            <div className="result-primary-value">{primaryValue}</div>
          </div>

          {output.ok && output.mode === 'standard' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Median</span>
                <span className="result-row-value">{formatNumber(output.median, 4)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Mode</span>
                <span className="result-row-value">{modeLabel}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Sum / Count</span>
                <span className="result-row-value">
                  {formatNumber(output.sum, 4)} ({output.count} items)
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Min / Max / Range</span>
                <span className="result-row-value">
                  {formatNumber(output.min, 4)} / {formatNumber(output.max, 4)} (Δ{' '}
                  {formatNumber(output.range, 4)})
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Std Dev (Pop. / Sample)</span>
                <span className="result-row-value">
                  {formatNumber(output.populationStdDev, 4)} /{' '}
                  {formatNumber(output.sampleStdDev, 4)}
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

          {output.ok && output.mode === 'weighted' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Weighted Sum</span>
                <span className="result-row-value">{formatNumber(output.weightedSum, 4)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Weight</span>
                <span className="result-row-value">{formatNumber(output.totalWeight, 4)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Items</span>
                <span className="result-row-value">{output.count}</span>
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
