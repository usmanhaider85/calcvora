import { validateNumber } from '../validation/validators';

export function calculateDiscount({
  originalPrice,
  discountPercent,
  extraDiscountPercent = 0,
  taxPercent = 0
}) {
  const priceCheck = validateNumber(originalPrice, { label: 'Original price', min: 0 });
  if (!priceCheck.valid) return { ok: false, error: priceCheck.error };

  const d1Check = validateNumber(discountPercent, { label: 'Discount (%)', min: 0, max: 100 });
  if (!d1Check.valid) return { ok: false, error: d1Check.error };

  const d2Check = validateNumber(extraDiscountPercent, {
    label: 'Additional discount (%)',
    min: 0,
    max: 100
  });
  if (!d2Check.valid) return { ok: false, error: d2Check.error };

  const taxCheck = validateNumber(taxPercent, { label: 'Sales tax / VAT (%)', min: 0, max: 100 });
  if (!taxCheck.valid) return { ok: false, error: taxCheck.error };

  const orig = priceCheck.value;
  const d1 = d1Check.value;
  const d2 = d2Check.value;
  const tax = taxCheck.value;

  const firstSavings = orig * (d1 / 100);
  const priceAfterFirst = orig - firstSavings;
  const secondSavings = priceAfterFirst * (d2 / 100);
  const discountedPrice = priceAfterFirst - secondSavings;
  const totalSavings = firstSavings + secondSavings;
  const effectiveDiscountPercent = orig > 0 ? (totalSavings / orig) * 100 : 0;

  const taxAmount = discountedPrice * (tax / 100);
  const finalPrice = discountedPrice + taxAmount;

  return {
    ok: true,
    mode: 'sale',
    originalPrice: orig,
    firstSavings,
    secondSavings,
    totalSavings,
    discountedPrice,
    effectiveDiscountPercent,
    taxAmount,
    finalPrice
  };
}

export function calculateOriginalPrice({ salePrice, discountPercent }) {
  const saleCheck = validateNumber(salePrice, { label: 'Sale price', min: 0 });
  if (!saleCheck.valid) return { ok: false, error: saleCheck.error };

  const dCheck = validateNumber(discountPercent, {
    label: 'Discount (%)',
    min: 0,
    max: 99.99
  });
  if (!dCheck.valid) return { ok: false, error: dCheck.error };

  const sale = saleCheck.value;
  const d = dCheck.value;
  const originalPrice = sale / (1 - d / 100);
  const amountSaved = originalPrice - sale;

  return {
    ok: true,
    mode: 'original',
    salePrice: sale,
    discountPercent: d,
    originalPrice,
    amountSaved
  };
}
