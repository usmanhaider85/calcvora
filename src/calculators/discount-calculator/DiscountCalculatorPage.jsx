import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateDiscount, calculateOriginalPrice } from '../../utils/calculations/discount';
import {
  SUPPORTED_CURRENCIES,
  formatCurrency,
  formatPercent
} from '../../utils/formatting/currency';

const MODES = [
  { id: 'sale', label: 'Calculate Sale Price' },
  { id: 'original', label: 'Find Original Price' }
];

const QUICK_DISCOUNTS = [10, 20, 25, 30, 50];

const FAQS = [
  {
    question: 'How does a double discount calculator work (e.g., 20% off + extra 10% off)?',
    answer:
      'Double discounts apply sequentially, not by adding the percentages together. A 20% discount on $100 brings it to $80, and an extra 10% off $80 saves $8 more for a final price of $72 (a 28% effective discount, not 30%).'
  },
  {
    question: 'How do I find the original price before discount?',
    answer:
      'Switch to the "Find Original Price" tab, enter the sale price and discount percentage, and click Calculate. The formula divides the sale price by (1 − Discount ÷ 100).'
  },
  {
    question: 'Is sales tax or VAT applied before or after the discount?',
    answer:
      'In retail transactions, sales tax or VAT is calculated on the price after discount rather than the original sticker price.'
  }
];

export default function DiscountCalculatorPage() {
  const calculator = getCalculatorBySlug('discount-calculator');
  const [mode, setMode] = useState('sale');
  const [currency, setCurrency] = useState('USD');
  const [originalPrice, setOriginalPrice] = useState('120');
  const [salePrice, setSalePrice] = useState('96');
  const [discountPercent, setDiscountPercent] = useState('20');
  const [extraDiscountPercent, setExtraDiscountPercent] = useState('0');
  const [taxPercent, setTaxPercent] = useState('0');
  const [output, setOutput] = useState(() =>
    calculateDiscount({
      originalPrice: '120',
      discountPercent: '20',
      extraDiscountPercent: '0',
      taxPercent: '0'
    })
  );

  const runCalc = (nextMode = mode, nextDiscount = discountPercent) => {
    if (nextMode === 'sale') {
      setOutput(
        calculateDiscount({
          originalPrice,
          discountPercent: nextDiscount,
          extraDiscountPercent,
          taxPercent
        })
      );
    } else {
      setOutput(calculateOriginalPrice({ salePrice, discountPercent: nextDiscount }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCalc();
  };

  const handleReset = () => {
    setMode('sale');
    setCurrency('USD');
    setOriginalPrice('120');
    setSalePrice('96');
    setDiscountPercent('20');
    setExtraDiscountPercent('0');
    setTaxPercent('0');
    setOutput(
      calculateDiscount({
        originalPrice: '120',
        discountPercent: '20',
        extraDiscountPercent: '0',
        taxPercent: '0'
      })
    );
  };

  const pdfPayload = output.ok
    ? output.mode === 'sale'
      ? {
          inputs: [
            { label: 'Mode', value: 'Calculate Sale Price' },
            { label: 'Currency', value: currency },
            { label: 'Original Price', value: formatCurrency(output.originalPrice, currency) },
            { label: 'Primary Discount', value: `${discountPercent}%` },
            { label: 'Double / Extra Discount', value: `${extraDiscountPercent || 0}%` },
            { label: 'Sales Tax / VAT', value: `${taxPercent || 0}%` }
          ],
          outputs: [
            { label: 'Final Price (with Tax)', value: formatCurrency(output.finalPrice, currency) },
            {
              label: 'Price After Discount',
              value: formatCurrency(output.discountedPrice, currency)
            },
            { label: 'Total Discount Savings', value: formatCurrency(output.totalSavings, currency) },
            {
              label: 'Effective Discount %',
              value: formatPercent(output.effectiveDiscountPercent, 2)
            },
            { label: 'Tax Amount', value: formatCurrency(output.taxAmount, currency) }
          ],
          formula:
            'Sale Price = Original × (1 − d1/100) × (1 − d2/100); Final = Sale Price × (1 + tax/100)'
        }
      : {
          inputs: [
            { label: 'Mode', value: 'Find Original Price Before Discount' },
            { label: 'Currency', value: currency },
            { label: 'Sale Price', value: formatCurrency(output.salePrice, currency) },
            { label: 'Discount Percentage', value: `${output.discountPercent}%` }
          ],
          outputs: [
            { label: 'Original Price', value: formatCurrency(output.originalPrice, currency) },
            { label: 'Amount Saved', value: formatCurrency(output.amountSaved, currency) }
          ],
          formula: 'Original Price = Sale Price ÷ (1 − Discount ÷ 100)'
        }
    : null;

  const copyText = output.ok
    ? output.mode === 'sale'
      ? `Discount Calculator (${currency}): Final Price = ${formatCurrency(output.finalPrice, currency)} | You Save ${formatCurrency(output.totalSavings, currency)} (${formatPercent(output.effectiveDiscountPercent, 2)} off)`
      : `Original Price Calculator (${currency}): Original Price = ${formatCurrency(output.originalPrice, currency)} (Sale ${formatCurrency(output.salePrice, currency)} at ${output.discountPercent}% off)`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="how-stacked-discounts-and-sales-tax-work"
      relatedArticleTitle="How Stacked Discounts and Sales Tax / VAT Actually Work"
      formulaSection={
        <>
          <h2>Percentage Discount &amp; Original Price Formulas</h2>
          <div className="formula-box">
            Discount Amount = Original Price × (Discount ÷ 100){'\n'}
            Price After Discount = Original × (1 − d₁ ÷ 100) × (1 − d₂ ÷ 100){'\n'}
            Original Price = Sale Price ÷ (1 − Discount ÷ 100)
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example (20% Off &amp; Double Discount)</h2>
          <p>
            An item listed at <strong>$120</strong> with a <strong>20% off</strong> sale:
          </p>
          <ol>
            <li>Discount amount: $120 × 0.20 = <strong>$24.00 saved</strong></li>
            <li>Sale price after discount: $120 − $24 = <strong>$96.00</strong></li>
            <li>With an extra 10% double discount: $96 × 0.90 = <strong>$86.40</strong></li>
          </ol>
        </>
      }
      explanationSection={
        <>
          <h2>How Much Will You Save With a Discount?</h2>
          <p>
            Use this tool as a <strong>sale price calculator</strong>, a{' '}
            <strong>20 percent off calculator</strong> (or any custom percentage), a{' '}
            <strong>double discount calculator</strong> for stacked promo codes, or an{' '}
            <strong>original price before discount calculator</strong> when working backward from a
            receipt.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Discount Calculator</h2>
          <ol>
            <li>Choose <strong>Calculate Sale Price</strong> or <strong>Find Original Price</strong>.</li>
            <li>Select your currency (USD, GBP, CAD, or AUD) and enter the price.</li>
            <li>Pick a quick preset (such as 20%) or enter a custom discount and optional extra discount/tax.</li>
            <li>Click <strong>Calculate</strong> to see your savings and final price.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="mode-tabs" role="tablist" aria-label="Discount calculation mode">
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

          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="disc-currency" className="form-label">
                Currency
              </label>
              <select
                id="disc-currency"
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

            {mode === 'sale' ? (
              <div className="form-group">
                <label htmlFor="disc-orig" className="form-label">
                  Original Price
                </label>
                <input
                  id="disc-orig"
                  type="number"
                  step="any"
                  min="0"
                  className="form-control"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                />
              </div>
            ) : (
              <div className="form-group">
                <label htmlFor="disc-sale" className="form-label">
                  Sale Price (After Discount)
                </label>
                <input
                  id="disc-sale"
                  type="number"
                  step="any"
                  min="0"
                  className="form-control"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="form-group">
            <span className="form-label">Quick Discount Presets</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {QUICK_DISCOUNTS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  className={`btn btn-sm ${Number(discountPercent) === pct ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => {
                    setDiscountPercent(String(pct));
                    runCalc(mode, String(pct));
                  }}
                >
                  {pct}% off
                </button>
              ))}
            </div>
          </div>

          <div className={`input-row ${mode === 'sale' ? 'input-row-3' : ''}`}>
            <div className="form-group">
              <label htmlFor="disc-1" className="form-label">
                Discount (%)
              </label>
              <input
                id="disc-1"
                type="number"
                step="any"
                min="0"
                max={mode === 'sale' ? 100 : 99.99}
                className="form-control"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
              />
            </div>

            {mode === 'sale' && (
              <>
                <div className="form-group">
                  <label htmlFor="disc-2" className="form-label">
                    Double Discount (%)
                  </label>
                  <input
                    id="disc-2"
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    className="form-control"
                    value={extraDiscountPercent}
                    onChange={(e) => setExtraDiscountPercent(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="disc-tax" className="form-label">
                    Tax / VAT (%)
                  </label>
                  <input
                    id="disc-tax"
                    type="number"
                    step="any"
                    min="0"
                    max="100"
                    className="form-control"
                    value={taxPercent}
                    onChange={(e) => setTaxPercent(e.target.value)}
                  />
                </div>
              </>
            )}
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
              {output.ok && output.mode === 'original' ? 'Original Price' : 'Final Price'}
            </div>
            <div className="result-primary-value">
              {output.ok
                ? formatCurrency(
                    output.mode === 'original' ? output.originalPrice : output.finalPrice,
                    currency
                  )
                : '—'}
            </div>
          </div>

          {output.ok && output.mode === 'sale' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Discount Amount Saved</span>
                <span className="result-row-value" style={{ color: 'var(--color-success)' }}>
                  {formatCurrency(output.totalSavings, currency)} (
                  {formatPercent(output.effectiveDiscountPercent, 2)})
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Price After Discount</span>
                <span className="result-row-value">
                  {formatCurrency(output.discountedPrice, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Tax / VAT Amount</span>
                <span className="result-row-value">
                  {formatCurrency(output.taxAmount, currency)}
                </span>
              </div>
              {output.originalPrice > 0 && (
                <div className="visual-meter">
                  <div className="visual-meter-header">
                    <span>You Pay ({formatPercent(100 - output.effectiveDiscountPercent, 1)})</span>
                    <span>Saved ({formatPercent(output.effectiveDiscountPercent, 1)})</span>
                  </div>
                  <div className="visual-meter-track">
                    <div
                      className="visual-meter-fill-accent"
                      style={{
                        width: `${Math.min(100, Math.max(0, 100 - output.effectiveDiscountPercent))}%`
                      }}
                    />
                    <div
                      className="visual-meter-fill-primary"
                      style={{
                        width: `${Math.min(100, Math.max(0, output.effectiveDiscountPercent))}%`
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {output.ok && output.mode === 'original' && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Sale Price</span>
                <span className="result-row-value">
                  {formatCurrency(output.salePrice, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Discount Applied</span>
                <span className="result-row-value">{output.discountPercent}%</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Amount Saved</span>
                <span className="result-row-value" style={{ color: 'var(--color-success)' }}>
                  {formatCurrency(output.amountSaved, currency)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}
