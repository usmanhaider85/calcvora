import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateTip } from '../../utils/calculations/tip';
import { SUPPORTED_CURRENCIES, formatCurrency } from '../../utils/formatting/currency';

const QUICK_TIPS = [10, 15, 18, 20, 25];

const FAQS = [
  {
    question: 'How much should I tip in the US, UK, Canada, and Australia?',
    answer:
      'In the US and Canada, 15% to 20% is standard for table service (use our 15%, 18%, or 20% quick presets). In the UK, 10% to 12.5% is common if a service charge is not already included. In Australia and New Zealand, tipping is optional and 10% is typical for exceptional service.'
  },
  {
    question: 'How does the tip calculator with tax work?',
    answer:
      'Enter your sales tax percentage and choose whether to calculate the tip on the pre-tax subtotal (standard etiquette) or the post-tax total. The calculator adds tax and tip together and splits the final bill evenly.'
  }
];

export default function TipCalculatorPage() {
  const calculator = getCalculatorBySlug('tip-calculator');
  const [currency, setCurrency] = useState('USD');
  const [billAmount, setBillAmount] = useState('120');
  const [tipPercent, setTipPercent] = useState('18');
  const [taxPercent, setTaxPercent] = useState('0');
  const [tipOnPreTax, setTipOnPreTax] = useState(true);
  const [people, setPeople] = useState('4');
  const [roundPerPerson, setRoundPerPerson] = useState(false);
  const [output, setOutput] = useState(() =>
    calculateTip({
      billAmount: '120',
      tipPercent: '18',
      people: '4',
      taxPercent: '0',
      tipOnPreTax: true,
      roundPerPerson: false
    })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(
      calculateTip({ billAmount, tipPercent, people, taxPercent, tipOnPreTax, roundPerPerson })
    );
  };

  const handleReset = () => {
    setCurrency('USD');
    setBillAmount('120');
    setTipPercent('18');
    setTaxPercent('0');
    setTipOnPreTax(true);
    setPeople('4');
    setRoundPerPerson(false);
    setOutput(
      calculateTip({
        billAmount: '120',
        tipPercent: '18',
        people: '4',
        taxPercent: '0',
        tipOnPreTax: true,
        roundPerPerson: false
      })
    );
  };

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Currency', value: currency },
          { label: 'Bill Subtotal', value: formatCurrency(output.billAmount, currency) },
          { label: 'Sales Tax %', value: `${output.taxPercent}%` },
          { label: 'Tip Percentage', value: `${output.tipPercent}%` },
          { label: 'Tip Basis', value: output.tipOnPreTax ? 'Pre-Tax Subtotal' : 'Post-Tax Total' },
          { label: 'Split Between (People)', value: String(output.people) },
          { label: 'Round Up Per Person', value: output.roundPerPerson ? 'Yes' : 'No' }
        ],
        outputs: [
          { label: 'Total per Person', value: formatCurrency(output.perPersonTotal, currency) },
          { label: 'Tip Amount', value: formatCurrency(output.tipAmount, currency) },
          { label: 'Tax Amount', value: formatCurrency(output.taxAmount, currency) },
          {
            label: 'Total Bill (incl. Tax & Tip)',
            value: formatCurrency(output.roundedTotalBill, currency)
          },
          { label: 'Tip per Person', value: formatCurrency(output.tipPerPerson, currency) }
        ],
        formula: 'Tip = TipBasis × (Tip% ÷ 100); Per Person = (Bill + Tax + Tip) ÷ People'
      }
    : null;

  const copyText = output.ok
    ? `Tip Calculator (${currency}): Bill ${formatCurrency(output.billAmount, currency)} + Tax ${formatCurrency(output.taxAmount, currency)} + ${output.tipPercent}% tip (${formatCurrency(output.tipAmount, currency)}) = ${formatCurrency(output.roundedTotalBill, currency)} (${formatCurrency(output.perPersonTotal, currency)} per person for ${output.people})`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="tipping-etiquette-and-bill-splitting-guide"
      relatedArticleTitle="Tipping Etiquette & Bill Splitting Guide (US, UK, Canada & Australia)"
      formulaSection={
        <>
          <h2>Restaurant Tip &amp; Bill Split Formula</h2>
          <div className="formula-box">
            Tax Amount = Bill Subtotal × (Tax % ÷ 100){'\n'}
            Tip Amount = (Pre-Tax or Post-Tax Bill) × (Tip % ÷ 100){'\n'}
            Total Bill = Bill Subtotal + Tax Amount + Tip Amount{'\n'}
            Tip per Person = Tip Amount ÷ People | Total per Person = Total Bill ÷ People
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example (18% Tip Split 4 Ways)</h2>
          <p>
            Using this tip and bill split calculator on a <strong>$120.00</strong> dinner bill for{' '}
            <strong>4 people</strong> with an <strong>18% tip</strong>:
          </p>
          <ul>
            <li>Tip Amount: $120.00 × 0.18 = <strong>$21.60</strong></li>
            <li>Total Bill: $120.00 + $21.60 = <strong>$141.60</strong></li>
            <li>Per Person: $141.60 ÷ 4 = <strong>$35.40</strong> ($5.40 tip per person)</li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>15%, 18%, and 20% Restaurant Tip &amp; Split Tip Calculator</h2>
          <p>
            Whether you need a <strong>15 percent tip calculator</strong> for lunch, an{' '}
            <strong>18 percent tip calculator</strong> or <strong>20 percent tip calculator</strong>{' '}
            for dinner, or a <strong>split tip calculator</strong> with optional sales tax for a
            group table, every share updates accurately in USD, GBP, CAD, or AUD.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Tip Calculator</h2>
          <ol>
            <li>Select your currency and enter the restaurant bill amount.</li>
            <li>Tap a quick preset (10%, 15%, 18%, 20%, 25%) or enter a custom tip percentage.</li>
            <li>Optionally enter sales tax % and the number of people splitting the bill.</li>
            <li>Click <strong>Calculate</strong> to see tip amount, tip per person, and total per person.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="tip-currency" className="form-label">
                Currency
              </label>
              <select
                id="tip-currency"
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
              <label htmlFor="tip-bill" className="form-label">
                Bill Amount (Subtotal)
              </label>
              <input
                id="tip-bill"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={billAmount}
                onChange={(e) => setBillAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">Quick Tip Presets</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {QUICK_TIPS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  className={`btn btn-sm ${Number(tipPercent) === pct ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setTipPercent(String(pct));
                    setOutput(
                      calculateTip({
                        billAmount,
                        tipPercent: pct,
                        people,
                        taxPercent,
                        tipOnPreTax,
                        roundPerPerson
                      })
                    );
                  }}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="input-row input-row-3">
            <div className="form-group">
              <label htmlFor="tip-pct" className="form-label">
                Tip (%)
              </label>
              <input
                id="tip-pct"
                type="number"
                step="any"
                min="0"
                max="500"
                className="form-control"
                value={tipPercent}
                onChange={(e) => setTipPercent(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="tip-tax" className="form-label">
                Sales Tax (%)
              </label>
              <input
                id="tip-tax"
                type="number"
                step="any"
                min="0"
                max="100"
                className="form-control"
                value={taxPercent}
                onChange={(e) => setTaxPercent(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="tip-people" className="form-label">
                People
              </label>
              <input
                id="tip-people"
                type="number"
                step="1"
                min="1"
                className="form-control"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </div>
          </div>

          <div
            className="form-group"
            style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}
          >
            <input
              id="tip-pretax"
              type="checkbox"
              checked={tipOnPreTax}
              onChange={(e) => setTipOnPreTax(e.target.checked)}
              style={{ width: '18px', height: '18px' }}
            />
            <label htmlFor="tip-pretax" style={{ fontWeight: 500, cursor: 'pointer' }}>
              Calculate tip on pre-tax subtotal (uncheck for post-tax)
            </label>
          </div>

          <div
            className="form-group"
            style={{ flexDirection: 'row', alignItems: 'center', gap: '0.6rem' }}
          >
            <input
              id="tip-round"
              type="checkbox"
              checked={roundPerPerson}
              onChange={(e) => setRoundPerPerson(e.target.checked)}
              style={{ width: '18px', height: '18px' }}
            />
            <label htmlFor="tip-round" style={{ fontWeight: 500, cursor: 'pointer' }}>
              Round up per-person share to nearest whole unit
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
            <div className="result-primary-label">Total Per Person</div>
            <div className="result-primary-value">
              {output.ok ? formatCurrency(output.perPersonTotal, currency) : '—'}
            </div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Tip Amount</span>
                <span className="result-row-value">{formatCurrency(output.tipAmount, currency)}</span>
              </div>
              {output.taxAmount > 0 && (
                <div className="result-row">
                  <span className="result-row-label">Tax Amount</span>
                  <span className="result-row-value">
                    {formatCurrency(output.taxAmount, currency)}
                  </span>
                </div>
              )}
              <div className="result-row">
                <span className="result-row-label">Total Bill</span>
                <span className="result-row-value">
                  {formatCurrency(output.roundedTotalBill, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Tip Per Person</span>
                <span className="result-row-value">
                  {formatCurrency(output.tipPerPerson, currency)}
                </span>
              </div>
              {output.roundedTotalBill > 0 && (
                <div className="visual-meter">
                  <div className="visual-meter-header">
                    <span>Base Bill</span>
                    <span>Tip Share ({output.tipPercent}%)</span>
                  </div>
                  <div className="visual-meter-track">
                    <div
                      className="visual-meter-fill-accent"
                      style={{
                        width: `${Math.min(100, Math.max(0, (output.billAmount / output.roundedTotalBill) * 100))}%`
                      }}
                    />
                    <div
                      className="visual-meter-fill-primary"
                      style={{
                        width: `${Math.min(100, Math.max(0, (output.tipAmount / output.roundedTotalBill) * 100))}%`
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
