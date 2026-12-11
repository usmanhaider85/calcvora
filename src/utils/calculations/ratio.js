import { validateNumber } from '../validation/validators';

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function gcdList(nums) {
  return nums.reduce((acc, n) => gcd(acc, n));
}

function decimalPlaces(n) {
  const s = String(n);
  if (s.includes('e-') || s.includes('E-')) {
    const [, exp] = s.toLowerCase().split('e-');
    return Number(exp) || 0;
  }
  const idx = s.indexOf('.');
  return idx === -1 ? 0 : s.length - idx - 1;
}

/**
 * Mode 'simplify': Simplify A : B (or A : B : C if useThree is true)
 * Mode 'scale': Scale A : B by factor
 * Mode 'solve': Solve A : B = C : D for whichever of C or D is empty
 * Mode 'divide': Divide a total quantity in ratio A : B (or A : B : C)
 */
export function calculateRatio({
  mode = 'simplify',
  a,
  b,
  e = '',
  useThree = false,
  factor = 2,
  c,
  d,
  totalQuantity = 100
}) {
  const aCheck = validateNumber(a, { label: 'Value A', min: 0, allowZero: false });
  if (!aCheck.valid) return { ok: false, error: aCheck.error };

  const bCheck = validateNumber(b, { label: 'Value B', min: 0, allowZero: false });
  if (!bCheck.valid) return { ok: false, error: bCheck.error };

  const numA = aCheck.value;
  const numB = bCheck.value;

  let numE = null;
  if (useThree && (mode === 'simplify' || mode === 'divide')) {
    const eCheck = validateNumber(e, { label: 'Value C (3rd term)', min: 0, allowZero: false });
    if (!eCheck.valid) return { ok: false, error: eCheck.error };
    numE = eCheck.value;
  }

  if (mode === 'simplify') {
    const values = numE !== null ? [numA, numB, numE] : [numA, numB];
    const scalePow = Math.max(...values.map(decimalPlaces));
    const multiplier = 10 ** Math.min(scalePow, 6);
    const ints = values.map((v) => Math.round(v * multiplier));
    const divisor = gcdList(ints);
    const simplified = ints.map((v) => v / divisor);
    const sum = values.reduce((acc, v) => acc + v, 0);

    return {
      ok: true,
      mode,
      useThree: numE !== null,
      simplifiedA: simplified[0],
      simplifiedB: simplified[1],
      simplifiedC: simplified[2] ?? null,
      gcd: divisor / multiplier,
      decimalRatio: numA / numB,
      fractionRatio: `${simplified[0]}/${simplified[1]}`,
      fractionPartA: `${simplified[0]}/${simplified.reduce((acc, v) => acc + v, 0)}`,
      percentA: (numA / sum) * 100,
      percentB: (numB / sum) * 100,
      percentC: numE !== null ? (numE / sum) * 100 : null
    };
  }

  if (mode === 'divide') {
    const qCheck = validateNumber(totalQuantity, { label: 'Total quantity', min: 0 });
    if (!qCheck.valid) return { ok: false, error: qCheck.error };
    const total = qCheck.value;
    const sum = numA + numB + (numE ?? 0);

    return {
      ok: true,
      mode,
      useThree: numE !== null,
      totalQuantity: total,
      shareA: (total * numA) / sum,
      shareB: (total * numB) / sum,
      shareC: numE !== null ? (total * numE) / sum : null,
      percentA: (numA / sum) * 100,
      percentB: (numB / sum) * 100,
      percentC: numE !== null ? (numE / sum) * 100 : null
    };
  }

  if (mode === 'scale') {
    const fCheck = validateNumber(factor, { label: 'Scale factor', min: 0, allowZero: false });
    if (!fCheck.valid) return { ok: false, error: fCheck.error };
    const f = fCheck.value;
    return {
      ok: true,
      mode,
      scaledA: numA * f,
      scaledB: numB * f,
      factor: f,
      decimalRatio: numA / numB
    };
  }

  if (mode === 'solve') {
    const hasC = c !== '' && c !== null && c !== undefined;
    const hasD = d !== '' && d !== null && d !== undefined;

    if (hasC && !hasD) {
      const cCheck = validateNumber(c, { label: 'Value C', min: 0 });
      if (!cCheck.valid) return { ok: false, error: cCheck.error };
      const solvedD = (cCheck.value * numB) / numA;
      return {
        ok: true,
        mode,
        solvedField: 'D',
        a: numA,
        b: numB,
        c: cCheck.value,
        d: solvedD
      };
    }

    if (hasD && !hasC) {
      const dCheck = validateNumber(d, { label: 'Value D', min: 0 });
      if (!dCheck.valid) return { ok: false, error: dCheck.error };
      const solvedC = (numA * dCheck.value) / numB;
      return {
        ok: true,
        mode,
        solvedField: 'C',
        a: numA,
        b: numB,
        c: solvedC,
        d: dCheck.value
      };
    }

    return {
      ok: false,
      error: 'Enter either Value C or Value D (and leave the other blank) to solve the proportion.'
    };
  }

  return { ok: false, error: 'Unsupported ratio mode.' };
}
