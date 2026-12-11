import { validateNumber } from '../validation/validators';

export function calculateTip({
  billAmount,
  tipPercent = 15,
  people = 1,
  taxPercent = 0,
  tipOnPreTax = true,
  roundPerPerson = false
}) {
  const billCheck = validateNumber(billAmount, { label: 'Bill amount', min: 0 });
  if (!billCheck.valid) return { ok: false, error: billCheck.error };

  const tipCheck = validateNumber(tipPercent, { label: 'Tip (%)', min: 0, max: 500 });
  if (!tipCheck.valid) return { ok: false, error: tipCheck.error };

  const peopleCheck = validateNumber(people, {
    label: 'Number of people',
    min: 1,
    max: 1000,
    integer: true
  });
  if (!peopleCheck.valid) return { ok: false, error: peopleCheck.error };

  const taxCheck = validateNumber(taxPercent, { label: 'Sales tax (%)', min: 0, max: 100 });
  if (!taxCheck.valid) return { ok: false, error: taxCheck.error };

  const bill = billCheck.value;
  const pct = tipCheck.value;
  const count = peopleCheck.value;
  const taxPct = taxCheck.value;

  const taxAmount = bill * (taxPct / 100);
  const billWithTax = bill + taxAmount;
  const tipBase = tipOnPreTax ? bill : billWithTax;
  const tipAmount = tipBase * (pct / 100);
  const totalBill = billWithTax + tipAmount;

  const rawPerPerson = totalBill / count;
  const perPersonTotal = roundPerPerson ? Math.ceil(rawPerPerson) : rawPerPerson;
  const tipPerPerson = tipAmount / count;
  const roundedTotalBill = roundPerPerson ? perPersonTotal * count : totalBill;

  return {
    ok: true,
    billAmount: bill,
    taxPercent: taxPct,
    taxAmount,
    billWithTax,
    tipPercent: pct,
    tipOnPreTax,
    people: count,
    tipAmount,
    totalBill,
    roundedTotalBill,
    tipPerPerson,
    perPersonTotal,
    roundPerPerson
  };
}
