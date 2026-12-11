export function parseNumberList(rawText) {
  if (!rawText || typeof rawText !== 'string' || !rawText.trim()) {
    return { ok: false, error: 'Please enter at least one number.' };
  }

  const tokens = rawText
    .trim()
    .split(/[\s,;]+/)
    .filter(Boolean);

  if (tokens.length === 0) {
    return { ok: false, error: 'Please enter at least one number.' };
  }

  const numbers = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const val = Number(tokens[i]);
    if (!Number.isFinite(val)) {
      return {
        ok: false,
        error: `"${tokens[i]}" is not a valid number. Separate numbers with commas, spaces, or new lines.`
      };
    }
    numbers.push(val);
  }

  return { ok: true, numbers };
}

export function calculateAverage(rawText) {
  const parsed = parseNumberList(rawText);
  if (!parsed.ok) return parsed;

  const nums = parsed.numbers;
  const count = nums.length;
  const sum = nums.reduce((acc, n) => acc + n, 0);
  const mean = sum / count;

  const sorted = [...nums].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[count - 1];
  const range = max - min;

  const mid = Math.floor(count / 2);
  const median = count % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];

  const freq = new Map();
  let maxFreq = 0;
  for (const n of nums) {
    const next = (freq.get(n) || 0) + 1;
    freq.set(n, next);
    if (next > maxFreq) maxFreq = next;
  }
  const modes =
    maxFreq > 1
      ? Array.from(freq.entries())
          .filter(([, f]) => f === maxFreq)
          .map(([val]) => val)
          .sort((a, b) => a - b)
      : [];

  const sqDiffSum = nums.reduce((acc, n) => acc + (n - mean) ** 2, 0);
  const populationStdDev = Math.sqrt(sqDiffSum / count);
  const sampleStdDev = count > 1 ? Math.sqrt(sqDiffSum / (count - 1)) : 0;

  const steps = [
    `Count the numbers: n = ${count}`,
    `Add all numbers: Sum = ${sum}`,
    `Divide Sum by Count: ${sum} ÷ ${count} = ${mean}`
  ];

  return {
    ok: true,
    mode: 'standard',
    count,
    sum,
    mean,
    median,
    modes,
    modeFrequency: maxFreq,
    min,
    max,
    range,
    populationStdDev,
    sampleStdDev,
    sorted,
    steps
  };
}

/**
 * Weighted average from lines of "value, weight" (or "value:weight")
 */
export function calculateWeightedAverage(rawPairsText) {
  if (!rawPairsText || typeof rawPairsText !== 'string' || !rawPairsText.trim()) {
    return { ok: false, error: 'Please enter value and weight pairs (one per line).' };
  }

  const lines = rawPairsText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    return { ok: false, error: 'Please enter at least one value and weight pair.' };
  }

  let weightedSum = 0;
  let totalWeight = 0;
  const pairs = [];

  for (let i = 0; i < lines.length; i += 1) {
    const parts = lines[i].split(/[,;:\s]+/).filter(Boolean);
    if (parts.length !== 2) {
      return {
        ok: false,
        error: `Line ${i + 1} ("${lines[i]}") must contain exactly two numbers: Value and Weight.`
      };
    }
    const value = Number(parts[0]);
    const weight = Number(parts[1]);
    if (!Number.isFinite(value) || !Number.isFinite(weight)) {
      return { ok: false, error: `Line ${i + 1} contains an invalid number.` };
    }
    if (weight < 0) {
      return { ok: false, error: `Line ${i + 1}: Weight cannot be negative.` };
    }
    weightedSum += value * weight;
    totalWeight += weight;
    pairs.push({ value, weight });
  }

  if (totalWeight <= 0) {
    return { ok: false, error: 'Total weight must be greater than zero.' };
  }

  const weightedMean = weightedSum / totalWeight;
  const steps = [
    `Multiply each value by its weight and sum: Σ(Value × Weight) = ${weightedSum}`,
    `Sum all weights: Σ(Weight) = ${totalWeight}`,
    `Divide weighted sum by total weight: ${weightedSum} ÷ ${totalWeight} = ${weightedMean}`
  ];

  return {
    ok: true,
    mode: 'weighted',
    count: pairs.length,
    weightedSum,
    totalWeight,
    weightedMean,
    pairs,
    steps
  };
}
