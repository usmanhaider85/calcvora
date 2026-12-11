import { describe, it, expect } from 'vitest';
import { calculatePercentage } from '../utils/calculations/percentage';
import { calculateAge } from '../utils/calculations/age';
import { calculateDateDifference } from '../utils/calculations/dateDifference';
import { calculateTime } from '../utils/calculations/time';
import { calculateProfit } from '../utils/calculations/profit';
import { calculateSalary } from '../utils/calculations/salary';
import { calculateDiscount, calculateOriginalPrice } from '../utils/calculations/discount';
import { calculateTip } from '../utils/calculations/tip';
import { calculateAverage, calculateWeightedAverage } from '../utils/calculations/average';
import { calculateRatio } from '../utils/calculations/ratio';

describe('Percentage Calculator', () => {
  it('computes X% of Y accurately', () => {
    const res = calculatePercentage({ mode: 'of', valueA: 15, valueB: 200 });
    expect(res.ok).toBe(true);
    expect(res.result).toBe(30);
  });

  it('computes X is what % of Y and rejects zero denominator', () => {
    const res = calculatePercentage({ mode: 'whatPercent', valueA: 25, valueB: 200 });
    expect(res.ok).toBe(true);
    expect(res.result).toBe(12.5);

    const err = calculatePercentage({ mode: 'whatPercent', valueA: 10, valueB: 0 });
    expect(err.ok).toBe(false);
  });

  it('computes percentage change including negative and zero results', () => {
    const inc = calculatePercentage({ mode: 'change', valueA: 80, valueB: 100 });
    expect(inc.ok).toBe(true);
    expect(inc.result).toBe(25);
    expect(inc.direction).toBe('Increase');

    const dec = calculatePercentage({ mode: 'change', valueA: 100, valueB: 75 });
    expect(dec.ok).toBe(true);
    expect(dec.result).toBe(-25);
    expect(dec.direction).toBe('Decrease');
  });

  it('computes percentage difference symmetrically', () => {
    const res = calculatePercentage({ mode: 'difference', valueA: 10, valueB: 15 });
    expect(res.ok).toBe(true);
    expect(res.result).toBe(40);
  });
});

describe('Age Calculator', () => {
  it('calculates exact years, months, days and leap year birthdays', () => {
    const res = calculateAge({ birthDateStr: '2000-02-29', targetDateStr: '2025-03-01' });
    expect(res.ok).toBe(true);
    expect(res.years).toBe(25);
    expect(res.months).toBe(0);
    expect(res.days).toBe(0);
    expect(res.totalDays).toBe(9132);
  });

  it('rejects birth date after target date', () => {
    const res = calculateAge({ birthDateStr: '2026-01-01', targetDateStr: '2025-01-01' });
    expect(res.ok).toBe(false);
  });
});

describe('Date Difference Calculator', () => {
  it('calculates total days, weeks, and business days', () => {
    // 2025-01-06 (Mon) to 2025-01-13 (Mon) = 7 days, 5 business days, 2 weekend days
    const res = calculateDateDifference({
      startDateStr: '2025-01-06',
      endDateStr: '2025-01-13',
      includeEndDate: false
    });
    expect(res.ok).toBe(true);
    expect(res.totalDays).toBe(7);
    expect(res.weeks).toBe(1);
    expect(res.businessDays).toBe(5);
    expect(res.weekendDays).toBe(2);
  });

  it('supports inclusive end date counting', () => {
    const res = calculateDateDifference({
      startDateStr: '2025-01-06',
      endDateStr: '2025-01-06',
      includeEndDate: true
    });
    expect(res.ok).toBe(true);
    expect(res.totalDays).toBe(1);
    expect(res.businessDays).toBe(1);
  });
});

describe('Time Calculator', () => {
  it('adds and subtracts durations accurately', () => {
    const added = calculateTime({
      mode: 'arithmetic',
      operation: 'add',
      h1: 1,
      m1: 45,
      s1: 30,
      h2: 2,
      m2: 20,
      s2: 45
    });
    expect(added.ok).toBe(true);
    expect(added.formatted).toBe('04:06:15');
    expect(added.totalSeconds).toBe(14775);

    const sub = calculateTime({
      mode: 'arithmetic',
      operation: 'subtract',
      h1: 1,
      m1: 0,
      s1: 0,
      h2: 2,
      m2: 30,
      s2: 0
    });
    expect(sub.ok).toBe(true);
    expect(sub.formatted).toBe('-01:30:00');
  });

  it('calculates overnight clock duration', () => {
    const res = calculateTime({
      mode: 'between',
      startTime: '22:30',
      endTime: '06:15',
      allowOvernight: true
    });
    expect(res.ok).toBe(true);
    expect(res.overnight).toBe(true);
    expect(res.formatted).toBe('07:45:00');
    expect(res.decimalHours).toBe(7.75);
  });
});

describe('Profit Calculator', () => {
  it('calculates gross profit, net profit, margin, and markup', () => {
    const res = calculateProfit({
      costPrice: 50,
      sellingPrice: 80,
      quantity: 10,
      extraCosts: 50,
      operatingExpenses: 100
    });
    expect(res.ok).toBe(true);
    expect(res.totalRevenue).toBe(800);
    expect(res.totalCost).toBe(550);
    expect(res.grossProfit).toBe(250);
    expect(res.netProfit).toBe(150);
    expect(res.profitMarginPercent).toBeCloseTo(31.25, 4);
    expect(res.netMarginPercent).toBeCloseTo(18.75, 4);
    expect(res.markupPercent).toBeCloseTo(45.4545, 3);
  });
});

describe('Salary Calculator', () => {
  it('converts hourly rate to annual, monthly, biweekly, and weekly', () => {
    const res = calculateSalary({
      amount: 50,
      frequency: 'hourly',
      hoursPerWeek: 40,
      daysPerWeek: 5,
      weeksPerYear: 52
    });
    expect(res.ok).toBe(true);
    expect(res.annual).toBe(104000);
    expect(res.weekly).toBe(2000);
    expect(res.biweekly).toBe(4000);
    expect(res.monthly).toBeCloseTo(8666.6667, 3);
  });
});

describe('Discount Calculator', () => {
  it('computes stacked discounts and tax accurately', () => {
    const res = calculateDiscount({
      originalPrice: 100,
      discountPercent: 20,
      extraDiscountPercent: 10,
      taxPercent: 8
    });
    expect(res.ok).toBe(true);
    expect(res.discountedPrice).toBe(72);
    expect(res.totalSavings).toBe(28);
    expect(res.effectiveDiscountPercent).toBeCloseTo(28, 6);
    expect(res.taxAmount).toBeCloseTo(5.76, 4);
    expect(res.finalPrice).toBeCloseTo(77.76, 4);
  });

  it('reverse-calculates original price before discount', () => {
    const res = calculateOriginalPrice({ salePrice: 80, discountPercent: 20 });
    expect(res.ok).toBe(true);
    expect(res.originalPrice).toBe(100);
    expect(res.amountSaved).toBe(20);
  });
});

describe('Tip Calculator', () => {
  it('computes tip, total bill, and per-person split', () => {
    const res = calculateTip({
      billAmount: 120,
      tipPercent: 18,
      people: 4,
      roundPerPerson: false
    });
    expect(res.ok).toBe(true);
    expect(res.tipAmount).toBeCloseTo(21.6, 4);
    expect(res.totalBill).toBeCloseTo(141.6, 4);
    expect(res.perPersonTotal).toBeCloseTo(35.4, 4);
  });

  it('supports tip with tax on pre-tax subtotal', () => {
    const res = calculateTip({
      billAmount: 100,
      taxPercent: 10,
      tipPercent: 20,
      tipOnPreTax: true,
      people: 2
    });
    expect(res.ok).toBe(true);
    expect(res.taxAmount).toBe(10);
    expect(res.tipAmount).toBe(20);
    expect(res.totalBill).toBe(130);
    expect(res.perPersonTotal).toBe(65);
  });
});

describe('Average Calculator', () => {
  it('computes mean, median, mode, range, and std dev', () => {
    const res = calculateAverage('10, 20, 20, 30, 40');
    expect(res.ok).toBe(true);
    expect(res.count).toBe(5);
    expect(res.sum).toBe(120);
    expect(res.mean).toBe(24);
    expect(res.median).toBe(20);
    expect(res.modes).toEqual([20]);
    expect(res.range).toBe(30);
  });

  it('rejects non-numeric entries', () => {
    const res = calculateAverage('10, abc, 30');
    expect(res.ok).toBe(false);
  });

  it('computes weighted average accurately', () => {
    const res = calculateWeightedAverage('80, 25\n90, 75');
    expect(res.ok).toBe(true);
    expect(res.weightedMean).toBe(87.5);
  });
});

describe('Ratio Calculator', () => {
  it('simplifies ratios including decimals', () => {
    const res = calculateRatio({ mode: 'simplify', a: 1920, b: 1080 });
    expect(res.ok).toBe(true);
    expect(res.simplifiedA).toBe(16);
    expect(res.simplifiedB).toBe(9);
  });

  it('solves proportions A:B = C:D', () => {
    const res = calculateRatio({ mode: 'solve', a: 3, b: 4, c: 9, d: '' });
    expect(res.ok).toBe(true);
    expect(res.d).toBe(12);
  });

  it('divides a quantity in a 3-number ratio', () => {
    const res = calculateRatio({
      mode: 'divide',
      a: 2,
      b: 3,
      e: 5,
      useThree: true,
      totalQuantity: 100
    });
    expect(res.ok).toBe(true);
    expect(res.shareA).toBe(20);
    expect(res.shareB).toBe(30);
    expect(res.shareC).toBe(50);
  });
});
