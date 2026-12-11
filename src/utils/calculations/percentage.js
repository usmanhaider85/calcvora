import { validateNumber } from '../validation/validators';

/**
 * Mode 'of': What is X% of Y?
 * Mode 'whatPercent': X is what % of Y?
 * Mode 'change': Percentage change from X (initial) to Y (final)
 * Mode 'difference': Percentage difference between A and B
 */
export function calculatePercentage({ mode = 'of', valueA, valueB }) {
  if (mode === 'of') {
    const pCheck = validateNumber(valueA, { label: 'Percentage (%)' });
    if (!pCheck.valid) return { ok: false, error: pCheck.error };

    const baseCheck = validateNumber(valueB, { label: 'Base value' });
    if (!baseCheck.valid) return { ok: false, error: baseCheck.error };

    const percent = pCheck.value;
    const base = baseCheck.value;
    const result = (percent / 100) * base;

    return {
      ok: true,
      mode,
      result,
      formula: `(${percent} / 100) × ${base} = ${result}`,
      steps: [
        `Convert ${percent}% to decimal: ${percent} ÷ 100 = ${percent / 100}`,
        `Multiply by base value: ${percent / 100} × ${base} = ${result}`
      ],
      inputs: { percent, base }
    };
  }

  if (mode === 'whatPercent') {
    const partCheck = validateNumber(valueA, { label: 'Part value' });
    if (!partCheck.valid) return { ok: false, error: partCheck.error };

    const wholeCheck = validateNumber(valueB, { label: 'Whole value', allowZero: false });
    if (!wholeCheck.valid) return { ok: false, error: wholeCheck.error };

    const part = partCheck.value;
    const whole = wholeCheck.value;
    const result = (part / whole) * 100;

    return {
      ok: true,
      mode,
      result,
      formula: `(${part} / ${whole}) × 100 = ${result}%`,
      steps: [
        `Divide part by whole: ${part} ÷ ${whole} = ${part / whole}`,
        `Multiply by 100 to get percentage: ${part / whole} × 100 = ${result}%`
      ],
      inputs: { part, whole }
    };
  }

  if (mode === 'change') {
    const initialCheck = validateNumber(valueA, { label: 'Initial value', allowZero: false });
    if (!initialCheck.valid) return { ok: false, error: initialCheck.error };

    const finalCheck = validateNumber(valueB, { label: 'Final value' });
    if (!finalCheck.valid) return { ok: false, error: finalCheck.error };

    const initial = initialCheck.value;
    const finalVal = finalCheck.value;
    const difference = finalVal - initial;
    const percentChange = (difference / Math.abs(initial)) * 100;
    const direction = percentChange > 0 ? 'Increase' : percentChange < 0 ? 'Decrease' : 'No change';

    return {
      ok: true,
      mode,
      result: percentChange,
      difference,
      direction,
      formula: `((${finalVal} - ${initial}) / |${initial}|) × 100 = ${percentChange}%`,
      steps: [
        `Find the difference: ${finalVal} - ${initial} = ${difference}`,
        `Divide by |${initial}|: ${difference} ÷ ${Math.abs(initial)} = ${difference / Math.abs(initial)}`,
        `Multiply by 100: ${percentChange}% (${direction})`
      ],
      inputs: { initial, finalVal }
    };
  }

  if (mode === 'difference') {
    const aCheck = validateNumber(valueA, { label: 'Value A' });
    if (!aCheck.valid) return { ok: false, error: aCheck.error };

    const bCheck = validateNumber(valueB, { label: 'Value B' });
    if (!bCheck.valid) return { ok: false, error: bCheck.error };

    const a = aCheck.value;
    const b = bCheck.value;
    const avgAbs = (Math.abs(a) + Math.abs(b)) / 2;
    if (avgAbs === 0) {
      return { ok: false, error: 'Both values cannot be zero for percentage difference.' };
    }

    const diff = Math.abs(a - b);
    const result = (diff / avgAbs) * 100;

    return {
      ok: true,
      mode,
      result,
      difference: diff,
      formula: `(|${a} - ${b}| / ((|${a}| + |${b}|) / 2)) × 100 = ${result}%`,
      steps: [
        `Find absolute difference: |${a} - ${b}| = ${diff}`,
        `Find average of absolute values: (${Math.abs(a)} + ${Math.abs(b)}) ÷ 2 = ${avgAbs}`,
        `Divide and multiply by 100: (${diff} ÷ ${avgAbs}) × 100 = ${result}%`
      ],
      inputs: { a, b }
    };
  }

  return { ok: false, error: 'Unsupported percentage calculation mode.' };
}
