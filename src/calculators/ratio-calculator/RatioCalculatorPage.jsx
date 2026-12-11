import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateRatio } from '../../utils/calculations/ratio';
import { formatNumber, formatPercent } from '../../utils/formatting/currency';

const MODES = [
  { id: 'simplify', label: 'Simplify Ratio' },
  { id: 'scale', label: 'Equivalent / Scale' },
  { id: 'solve', label: 'Solve A:B = C:D' },
  { id: 'divide', label: 'Divide Quantity' }
];

const FAQS = [
  {
    question: 'How does the ratio simplifier and 3-number ratio calculator work?',
    answer:
      'Enter two numbers (or check "Use 3-number ratio A:B:C"), and the calculator finds the Greatest Common Divisor (GCD) to reduce the ratio to lowest integer terms while also showing fraction and percentage equivalents.'
  },
  {
    question: 'How do I divide a quantity in a ratio?',
    answer:
      'Select the "Divide Quantity" tab, enter your ratio terms and the total quantity to split, and click Calculate to see each share.'
  },
  {
    question: 'How do I solve a proportion A:B = C:D?',
    answer:
      'Switch to the "Solve A:B = C:D" tab, enter A, B, and either C or D (leaving the unknown field blank), and click Calculate.'
  }
];

export default function RatioCalculatorPage() {
  const calculator = getCalculatorBySlug('ratio-calculator');
  const [mode, setMode] = useState('simplify');
  const [useThree, setUseThree] = useState(false);
  const [a, setA] = useState('1920');
  const [b, setB] = useState('1080');
  const [eTerm, setETerm] = useState('720');
  const [factor, setFactor] = useState('2');
  const [c, setC] = useState('1280');
  const [d, setD] = useState('');
  const [totalQuantity, setTotalQuantity] = useState('500');
  const [output, setOutput] = useState(() =>
    calculateRatio({ mode: 'simplify', a: '1920', b: '1080' })
  );

  const runCalc = (nextMode = mode, nextUseThree = useThree) => {
    setOutput(
      calculateRatio({
        mode: nextMode,
        a,
        b,
        e: eTerm,
        useThree: nextUseThree,
        factor,
        c,
        d,
        totalQuantity
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setMode('simplify');
    setUseThree(false);
    setA('1920');
    setB('1080');
    setETerm('720');
    setFactor('2');
    setC('1280');
    setD('');
    setTotalQuantity('500');
    setOutput(calculateRatio({ mode: 'simplify', a: '1920', b: '1080' }));
  };

  const primaryDisplay = !output.ok
    ? '—'
    : output.mode === 'simplify'
      ? output.useThree
        ? `${output.simplifiedA} : ${output.simplifiedB} : ${output.simplifiedC}`
        : `${output.simplifiedA} : ${output.simplifiedB}`
      : output.mode === 'scale'
        ? `${formatNumber(output.scaledA, 4)} : ${formatNumber(output.scaledB, 4)}`
        : output.mode === 'divide'
          ? output.useThree
            ? `${formatNumber(output.shareA, 2)} : ${formatNumber(output.shareB, 2)} : ${formatNumber(output.shareC, 2)}`
            : `${formatNumber(output.shareA, 2)} & ${formatNumber(output.shareB, 2)}`
          : `${output.solvedField} = ${formatNumber(
              output.solvedField === 'D' ? output.d : output.c,
              4
            )}`;

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Mode', value: MODES.find((m) => m.id === mode)?.label || mode },
          { label: 'Ratio Terms', value: useThree ? `${a} : ${b} : ${eTerm}` : `${a} : ${b}` },
          ...(mode === 'scale' ? [{ label: 'Scale Factor', value: String(factor) }] : []),
          ...(mode === 'divide'
            ? [{ label: 'Total Quantity', value: String(totalQuantity) }]
            : []),
          ...(mode === 'solve'
            ? [{ label: 'Proportion C : D', value: `${c || '?'} : ${d || '?'}` }]
            : [])
        ],
        outputs: [
          { label: 'Result', value: primaryDisplay },
          ...(output.mode === 'simplify'
            ? [
                { label: 'Fraction (A/B)', value: output.fractionRatio },
                { label: 'Decimal Ratio (A ÷ B)', value: formatNumber(output.decimalRatio, 4) },
                {
                  label: 'Percentage Split',
                  value: output.useThree
                    ? `${formatPercent(output.percentA, 2)} / ${formatPercent(output.percentB, 2)} / ${formatPercent(output.percentC, 2)}`
                    : `${formatPercent(output.percentA, 2)} / ${formatPercent(output.percentB, 2)}`
                }
              ]
            : [])
        ],
        formula:
          mode === 'simplify'
            ? 'Simplified = (A ÷ GCD) : (B ÷ GCD)'
            : mode === 'scale'
              ? 'Equivalent = (A × Factor) : (B × Factor)'
              : mode === 'divide'
                ? 'Share = Total × (Term ÷ Sum of Terms)'
                : 'A ÷ B = C ÷ D  ⇒  D = (B × C) ÷ A'
      }
    : null;

  const copyText = output.ok ? `Ratio Calculator: ${primaryDisplay}` : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="understanding-ratios-and-proportions"
      relatedArticleTitle="Understanding Ratios, Proportions, and Aspect Ratios"
      formulaSection={
        <>
          <h2>How to Solve Ratios &amp; Proportions</h2>
          <div className="formula-box">
            Simplify: (A ÷ GCD) : (B ÷ GCD){'\n'}
            Equivalent Ratio: (A × k) : (B × k){'\n'}
            Divide Quantity: Share = Total × (Term ÷ Sum of Terms){'\n'}
            Proportion (A : B = C : D): A × D = B × C
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example (16:9 Aspect Ratio)</h2>
          <p>
            To simplify a screen resolution of <strong>1920 : 1080</strong>:
          </p>
          <ol>
            <li>Find the Greatest Common Divisor of 1920 and 1080, which is 120.</li>
            <li>Divide both numbers by 120: 1920 ÷ 120 = 16, and 1080 ÷ 120 = 9.</li>
            <li>Simplified ratio: <strong>16 : 9</strong> (fraction 16/9, 64% / 36% split).</li>
          </ol>
        </>
      }
      explanationSection={
        <>
          <h2>Ratio to Fraction, Ratio to Percentage &amp; 3-Number Ratios</h2>
          <p>
            Use this tool as a <strong>ratio simplifier</strong>, an{' '}
            <strong>equivalent ratio calculator</strong>, a{' '}
            <strong>ratio to fraction calculator</strong>, a{' '}
            <strong>ratio to percentage calculator</strong>, a{' '}
            <strong>proportion calculator</strong>, or a{' '}
            <strong>ratio calculator with three numbers</strong> to divide quantities fairly.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Ratio Calculator</h2>
          <ol>
            <li>Pick a mode: Simplify Ratio, Equivalent / Scale, Solve A:B = C:D, or Divide Quantity.</li>
            <li>Enter your ratio values (and toggle 3-number ratio if needed).</li>
            <li>Click <strong>Calculate</strong> to see the simplified ratio, fraction, percentages, or shares.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="mode-tabs" role="tablist" aria-label="Ratio calculation mode">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                className={`mode-tab ${mode === m.id ? 'active' : ''}`}
                onClick={() => {
                  setMode(m.id);
                  runCalc(m.id, useThree);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          {(mode === 'simplify' || mode === 'divide') && (
            <div
              className="form-group"
              style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem' }}
            >
              <input
                id="ratio-three"
                type="checkbox"
                checked={useThree}
                onChange={(ev) => {
                  setUseThree(ev.target.checked);
                  runCalc(mode, ev.target.checked);
                }}
                style={{ width: '18px', height: '18px' }}
              />
              <label htmlFor="ratio-three" style={{ fontWeight: 500, cursor: 'pointer' }}>
                Use 3-number ratio (A : B : C)
              </label>
            </div>
          )}

          <div
            className={`input-row ${useThree && (mode === 'simplify' || mode === 'divide') ? 'input-row-3' : 'input-row-2'}`}
          >
            <div className="form-group">
              <label htmlFor="ratio-a" className="form-label">
                Value A
              </label>
              <input
                id="ratio-a"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={a}
                onChange={(ev) => setA(ev.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="ratio-b" className="form-label">
                Value B
              </label>
              <input
                id="ratio-b"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={b}
                onChange={(ev) => setB(ev.target.value)}
              />
            </div>

            {useThree && (mode === 'simplify' || mode === 'divide') && (
              <div className="form-group">
                <label htmlFor="ratio-e" className="form-label">
                  Value C (3rd term)
                </label>
                <input
                  id="ratio-e"
                  type="number"
                  step="any"
                  min="0"
                  className="form-control"
                  value={eTerm}
                  onChange={(ev) => setETerm(ev.target.value)}
                />
              </div>
            )}
          </div>

          {mode === 'scale' && (
            <div className="form-group">
              <label htmlFor="ratio-factor" className="form-label">
                Scale Factor
              </label>
              <input
                id="ratio-factor"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={factor}
                onChange={(ev) => setFactor(ev.target.value)}
              />
            </div>
          )}

          {mode === 'divide' && (
            <div className="form-group">
              <label htmlFor="ratio-total" className="form-label">
                Total Quantity to Divide
              </label>
              <input
                id="ratio-total"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={totalQuantity}
                onChange={(ev) => setTotalQuantity(ev.target.value)}
              />
            </div>
          )}

          {mode === 'solve' && (
            <div className="input-row input-row-2">
              <div className="form-group">
                <label htmlFor="ratio-c" className="form-label">
                  Value C <span className="form-hint">(leave blank to solve)</span>
                </label>
                <input
                  id="ratio-c"
                  type="number"
                  step="any"
                  min="0"
                  className="form-control"
                  value={c}
                  onChange={(ev) => setC(ev.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="ratio-d" className="form-label">
                  Value D <span className="form-hint">(leave blank to solve)</span>
                </label>
                <input
                  id="ratio-d"
                  type="number"
                  step="any"
                  min="0"
                  className="form-control"
                  value={d}
                  onChange={(ev) => setD(ev.target.value)}
                />
              </div>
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
            <div className="result-primary-label">Calculated Result</div>
            <div className="result-primary-value">{primaryDisplay}</div>
          </div>

          {output.ok && output.mode === 'simplify' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Ratio to Fraction (A / B)</span>
                <span className="result-row-value">{output.fractionRatio}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Decimal Ratio (A ÷ B)</span>
                <span className="result-row-value">{formatNumber(output.decimalRatio, 4)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Ratio to Percentage Split</span>
                <span className="result-row-value">
                  {output.useThree
                    ? `${formatPercent(output.percentA, 2)} / ${formatPercent(output.percentB, 2)} / ${formatPercent(output.percentC, 2)}`
                    : `${formatPercent(output.percentA, 2)} / ${formatPercent(output.percentB, 2)}`}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Greatest Common Divisor</span>
                <span className="result-row-value">{formatNumber(output.gcd, 4)}</span>
              </div>
              {!output.useThree && (
                <div className="visual-meter">
                  <div className="visual-meter-header">
                    <span>A ({formatPercent(output.percentA, 1)})</span>
                    <span>B ({formatPercent(output.percentB, 1)})</span>
                  </div>
                  <div className="visual-meter-track">
                    <div
                      className="visual-meter-fill-accent"
                      style={{ width: `${Math.min(100, Math.max(0, output.percentA))}%` }}
                    />
                    <div
                      className="visual-meter-fill-primary"
                      style={{ width: `${Math.min(100, Math.max(0, output.percentB))}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {output.ok && output.mode === 'divide' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Share A ({formatPercent(output.percentA, 1)})</span>
                <span className="result-row-value">{formatNumber(output.shareA, 4)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Share B ({formatPercent(output.percentB, 1)})</span>
                <span className="result-row-value">{formatNumber(output.shareB, 4)}</span>
              </div>
              {output.useThree && (
                <div className="result-row">
                  <span className="result-row-label">
                    Share C ({formatPercent(output.percentC, 1)})
                  </span>
                  <span className="result-row-value">{formatNumber(output.shareC, 4)}</span>
                </div>
              )}
            </div>
          )}

          {output.ok && output.mode === 'solve' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Full Proportion</span>
                <span className="result-row-value">
                  {formatNumber(output.a, 4)} : {formatNumber(output.b, 4)} ={' '}
                  {formatNumber(output.c, 4)} : {formatNumber(output.d, 4)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
