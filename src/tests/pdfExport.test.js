import { describe, it, expect } from 'vitest';
import { buildCalculatorPdfDocument } from '../utils/pdf/exportCalculatorPdf';

describe('PDF Export System', () => {
  it('builds a valid PDF document with inputs, outputs, and formula', () => {
    const doc = buildCalculatorPdfDocument({
      calculatorTitle: 'Percentage Calculator',
      slug: 'percentage-calculator',
      inputs: [
        { label: 'Percentage', value: '15%' },
        { label: 'Base Value', value: '200' }
      ],
      outputs: [{ label: 'Result', value: '30' }],
      formula: '(15 / 100) × 200 = 30'
    });

    const arrayBuffer = doc.output('arraybuffer');
    expect(arrayBuffer.byteLength).toBeGreaterThan(500);
  });

  it('throws if outputs are empty', () => {
    expect(() =>
      buildCalculatorPdfDocument({
        calculatorTitle: 'Empty',
        slug: 'empty',
        inputs: [],
        outputs: []
      })
    ).toThrow();
  });
});
