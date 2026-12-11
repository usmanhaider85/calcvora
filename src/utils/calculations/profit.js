import { validateNumber } from '../validation/validators';

export function calculateProfit({
  costPrice,
  sellingPrice,
  quantity = 1,
  extraCosts = 0,
  operatingExpenses = 0
}) {
  const costCheck = validateNumber(costPrice, { label: 'Unit cost', min: 0 });
  if (!costCheck.valid) return { ok: false, error: costCheck.error };

  const sellCheck = validateNumber(sellingPrice, { label: 'Selling price', min: 0 });
  if (!sellCheck.valid) return { ok: false, error: sellCheck.error };

  const qtyCheck = validateNumber(quantity, { label: 'Quantity', min: 1, integer: true });
  if (!qtyCheck.valid) return { ok: false, error: qtyCheck.error };

  const extraCheck = validateNumber(extraCosts, { label: 'Additional costs', min: 0 });
  if (!extraCheck.valid) return { ok: false, error: extraCheck.error };

  const opCheck = validateNumber(operatingExpenses, { label: 'Operating expenses', min: 0 });
  if (!opCheck.valid) return { ok: false, error: opCheck.error };

  const unitCost = costCheck.value;
  const unitSell = sellCheck.value;
  const qty = qtyCheck.value;
  const extra = extraCheck.value;
  const opEx = opCheck.value;

  const totalRevenue = unitSell * qty;
  const totalCost = unitCost * qty + extra;
  const grossProfit = totalRevenue - totalCost;
  const netProfit = grossProfit - opEx;
  const profitPerUnit = grossProfit / qty;

  const profitMarginPercent = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;
  const netMarginPercent = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
  const markupPercent = totalCost > 0 ? (grossProfit / totalCost) * 100 : 0;

  return {
    ok: true,
    totalRevenue,
    totalCost,
    grossProfit,
    operatingExpenses: opEx,
    netProfit,
    profitPerUnit,
    profitMarginPercent,
    netMarginPercent,
    markupPercent,
    isLoss: netProfit < 0
  };
}
