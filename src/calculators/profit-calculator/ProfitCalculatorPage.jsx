import { useState } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout/CalculatorLayout';
import { getCalculatorBySlug } from '../../data/calculators';
import { calculateProfit } from '../../utils/calculations/profit';
import {
  SUPPORTED_CURRENCIES,
  formatCurrency,
  formatPercent
} from '../../utils/formatting/currency';

const FAQS = [
  {
    question: 'How do I calculate gross profit vs. net profit?',
    answer:
      'Gross profit equals Total Revenue minus Cost of Goods Sold (unit cost × quantity + direct additional costs). Net profit subtracts your operating or overhead expenses from gross profit.'
  },
  {
    question: 'What is the difference between profit percentage (margin) and markup?',
    answer:
      'Profit margin divides profit by selling revenue (Profit ÷ Revenue × 100). Markup divides profit by total cost (Profit ÷ Cost × 100). Margin is always lower than markup on profitable sales.'
  },
  {
    question: 'Does changing the currency perform live foreign exchange conversion?',
    answer:
      'No. Selecting USD, GBP, CAD, or AUD formats your numbers in that currency without applying live FX exchange rates.'
  }
];

export default function ProfitCalculatorPage() {
  const calculator = getCalculatorBySlug('profit-calculator');
  const [currency, setCurrency] = useState('USD');
  const [costPrice, setCostPrice] = useState('50');
  const [sellingPrice, setSellingPrice] = useState('80');
  const [quantity, setQuantity] = useState('10');
  const [extraCosts, setExtraCosts] = useState('50');
  const [operatingExpenses, setOperatingExpenses] = useState('0');
  const [output, setOutput] = useState(() =>
    calculateProfit({
      costPrice: '50',
      sellingPrice: '80',
      quantity: '10',
      extraCosts: '50',
      operatingExpenses: '0'
    })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setOutput(
      calculateProfit({ costPrice, sellingPrice, quantity, extraCosts, operatingExpenses })
    );
  };

  const handleReset = () => {
    setCurrency('USD');
    setCostPrice('50');
    setSellingPrice('80');
    setQuantity('10');
    setExtraCosts('50');
    setOperatingExpenses('0');
    setOutput(
      calculateProfit({
        costPrice: '50',
        sellingPrice: '80',
        quantity: '10',
        extraCosts: '50',
        operatingExpenses: '0'
      })
    );
  };

  const pdfPayload = output.ok
    ? {
        inputs: [
          { label: 'Currency', value: currency },
          { label: 'Cost Price per Unit', value: formatCurrency(Number(costPrice), currency) },
          { label: 'Selling Price per Unit', value: formatCurrency(Number(sellingPrice), currency) },
          { label: 'Quantity', value: String(quantity) },
          { label: 'Direct Additional Costs', value: formatCurrency(Number(extraCosts || 0), currency) },
          {
            label: 'Operating Expenses',
            value: formatCurrency(Number(operatingExpenses || 0), currency)
          }
        ],
        outputs: [
          { label: 'Gross Profit', value: formatCurrency(output.grossProfit, currency) },
          { label: 'Net Profit', value: formatCurrency(output.netProfit, currency) },
          { label: 'Total Revenue', value: formatCurrency(output.totalRevenue, currency) },
          { label: 'Total Cost (COGS)', value: formatCurrency(output.totalCost, currency) },
          { label: 'Gross Profit Margin', value: formatPercent(output.profitMarginPercent, 2) },
          { label: 'Net Profit Margin', value: formatPercent(output.netMarginPercent, 2) },
          { label: 'Markup Percentage', value: formatPercent(output.markupPercent, 2) },
          { label: 'Profit per Unit', value: formatCurrency(output.profitPerUnit, currency) }
        ],
        formula:
          'Gross Profit = Revenue − Total Cost | Net Profit = Gross Profit − Operating Expenses | Margin = (Profit ÷ Revenue) × 100'
      }
    : null;

  const copyText = output.ok
    ? `Profit Calculator (${currency}): Gross Profit = ${formatCurrency(output.grossProfit, currency)}, Net Profit = ${formatCurrency(output.netProfit, currency)}, Margin = ${formatPercent(output.profitMarginPercent, 2)}, Markup = ${formatPercent(output.markupPercent, 2)}`
    : '';

  return (
    <CalculatorLayout
      calculator={calculator}
      pdfPayload={pdfPayload}
      copyText={copyText}
      faqs={FAQS}
      relatedArticleSlug="profit-margin-vs-markup-explained"
      relatedArticleTitle="Profit Margin vs. Markup: Formulas, Examples, and Pricing Mistakes"
      formulaSection={
        <>
          <h2>How to Calculate Profit, Margin &amp; Markup</h2>
          <div className="formula-box">
            Total Revenue = Selling Price × Quantity{'\n'}
            Total Cost (COGS) = (Cost Price × Quantity) + Direct Additional Costs{'\n'}
            Gross Profit = Total Revenue − Total Cost{'\n'}
            Net Profit = Gross Profit − Operating Expenses{'\n'}
            Profit Percentage (Margin) = (Gross Profit ÷ Total Revenue) × 100{'\n'}
            Markup (%) = (Gross Profit ÷ Total Cost) × 100
          </div>
        </>
      }
      workedExample={
        <>
          <h2>Worked Example</h2>
          <p>
            Using this cost price and selling price calculator for <strong>10 units</strong> at{' '}
            <strong>$50</strong> cost, <strong>$50</strong> shipping, and <strong>$80</strong>{' '}
            selling price:
          </p>
          <ul>
            <li>Total Revenue: 10 × $80 = $800</li>
            <li>Total Cost: (10 × $50) + $50 = $550</li>
            <li>Gross Profit: $800 − $550 = <strong>$250</strong> ($25 profit per unit)</li>
            <li>Profit Margin: ($250 ÷ $800) × 100 = <strong>31.25%</strong></li>
            <li>Markup: ($250 ÷ $550) × 100 = <strong>45.45%</strong></li>
          </ul>
        </>
      }
      explanationSection={
        <>
          <h2>Business Profit, Gross Profit &amp; Net Profit</h2>
          <p>
            Whether you use this tool as a <strong>gross profit calculator</strong>, a{' '}
            <strong>net profit calculator</strong> (by entering operating expenses), or a{' '}
            <strong>profit per unit calculator</strong>, checking both margin and markup prevents
            underpricing across retail, e-commerce, and service businesses.
          </p>
        </>
      }
      howToUseSection={
        <>
          <h2>How to Use This Profit Calculator</h2>
          <ol>
            <li>Select your preferred currency (USD, GBP, CAD, or AUD).</li>
            <li>Enter the cost price per unit and selling price per unit.</li>
            <li>Enter unit quantity, any direct fees, and optional operating expenses.</li>
            <li>Click <strong>Calculate</strong> to view gross profit, net profit, margin, and markup.</li>
          </ol>
        </>
      }
    >
      <div className="calc-workspace">
        <form className="calc-card" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="profit-currency" className="form-label">
              Currency
            </label>
            <select
              id="profit-currency"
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

          <div className="input-row input-row-2">
            <div className="form-group">
              <label htmlFor="profit-cost" className="form-label">
                Cost Price per Unit
              </label>
              <input
                id="profit-cost"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="profit-sell" className="form-label">
                Selling Price per Unit
              </label>
              <input
                id="profit-sell"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="input-row input-row-3">
            <div className="form-group">
              <label htmlFor="profit-qty" className="form-label">
                Quantity (Units)
              </label>
              <input
                id="profit-qty"
                type="number"
                step="1"
                min="1"
                className="form-control"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="profit-extra" className="form-label">
                Direct Fees / Shipping
              </label>
              <input
                id="profit-extra"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={extraCosts}
                onChange={(e) => setExtraCosts(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="profit-opex" className="form-label">
                Operating Expenses
              </label>
              <input
                id="profit-opex"
                type="number"
                step="any"
                min="0"
                className="form-control"
                value={operatingExpenses}
                onChange={(e) => setOperatingExpenses(e.target.value)}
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
              {output.ok && output.isLoss ? 'Net Loss' : 'Gross Profit'}
            </div>
            <div className="result-primary-value">
              {output.ok ? formatCurrency(output.grossProfit, currency) : '—'}
            </div>
          </div>

          {output.ok && (
            <div className="result-breakdown">
              <div className="result-row">
                <span className="result-row-label">Net Profit (after Operating Expenses)</span>
                <span className="result-row-value">
                  {formatCurrency(output.netProfit, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Revenue</span>
                <span className="result-row-value">
                  {formatCurrency(output.totalRevenue, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Total Cost (COGS)</span>
                <span className="result-row-value">
                  {formatCurrency(output.totalCost, currency)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Gross / Net Margin</span>
                <span className="result-row-value">
                  {formatPercent(output.profitMarginPercent, 2)} /{' '}
                  {formatPercent(output.netMarginPercent, 2)}
                </span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Markup Percentage</span>
                <span className="result-row-value">{formatPercent(output.markupPercent, 2)}</span>
              </div>
              <div className="result-row">
                <span className="result-row-label">Profit per Unit</span>
                <span className="result-row-value">
                  {formatCurrency(output.profitPerUnit, currency)}
                </span>
              </div>
              {output.totalRevenue > 0 && (
                <div className="visual-meter">
                  <div className="visual-meter-header">
                    <span>Cost Share</span>
                    <span>Margin ({formatPercent(Math.max(0, output.profitMarginPercent), 1)})</span>
                  </div>
                  <div className="visual-meter-track">
                    <div
                      className="visual-meter-fill-accent"
                      style={{
                        width: `${Math.min(100, Math.max(0, (output.totalCost / output.totalRevenue) * 100))}%`
                      }}
                    />
                    <div
                      className="visual-meter-fill-primary"
                      style={{
                        width: `${Math.min(100, Math.max(0, output.profitMarginPercent))}%`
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
