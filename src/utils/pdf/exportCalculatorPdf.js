import { jsPDF } from 'jspdf';

/**
 * Generates and downloads a formatted PDF report for a calculator result.
 * Throws an error if required result data is missing.
 */
export function buildCalculatorPdfDocument({
  calculatorTitle,
  slug,
  inputs = [],
  outputs = [],
  formula = '',
  notes = ''
}) {
  if (!calculatorTitle || !Array.isArray(outputs) || outputs.length === 0) {
    throw new Error('Cannot export PDF: no calculated results are available.');
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const ensureSpace = (needed = 12) => {
    if (y + needed > pageHeight - 18) {
      doc.addPage();
      y = 18;
    }
  };

  // Header Banner
  doc.setFillColor(15, 76, 129);
  doc.rect(0, 0, pageWidth, 26, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('CalcVora', margin, 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Free Online Everyday Calculators | calcvora.com', margin, 19);

  const dateLabel = `Generated: ${new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })}`;
  doc.text(dateLabel, pageWidth - margin, 19, { align: 'right' });

  y = 36;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  const titleLines = doc.splitTextToSize(calculatorTitle, contentWidth);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 4;

  // Section Helper
  const drawSection = (heading, rows) => {
    if (!rows || rows.length === 0) return;
    ensureSpace(16);
    doc.setFillColor(241, 245, 249);
    doc.rect(margin, y, contentWidth, 8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 76, 129);
    doc.text(heading, margin + 3, y + 5.5);
    y += 12;

    doc.setFontSize(10);
    rows.forEach((row) => {
      const label = String(row.label ?? '');
      const val = String(row.value ?? '');
      const labelLines = doc.splitTextToSize(label, contentWidth * 0.48);
      const valLines = doc.splitTextToSize(val, contentWidth * 0.48);
      const lineCount = Math.max(labelLines.length, valLines.length);
      ensureSpace(lineCount * 5.5 + 4);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(labelLines, margin + 2, y);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text(valLines, pageWidth - margin - 2, y, { align: 'right' });

      y += lineCount * 5.2 + 2.5;
      doc.setDrawColor(226, 232, 240);
      doc.line(margin, y - 1, pageWidth - margin, y - 1);
      y += 2;
    });
    y += 4;
  };

  drawSection('Input Values', inputs);
  drawSection('Calculated Results', outputs);

  if (formula) {
    ensureSpace(20);
    doc.setFillColor(230, 247, 245);
    const formulaLines = doc.splitTextToSize(`Formula: ${formula}`, contentWidth - 8);
    const boxHeight = formulaLines.length * 5.5 + 8;
    doc.rect(margin, y, contentWidth, boxHeight, 'F');
    doc.setFont('courier', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(formulaLines, margin + 4, y + 6);
    y += boxHeight + 6;
  }

  if (notes) {
    ensureSpace(16);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);
    const noteLines = doc.splitTextToSize(notes, contentWidth);
    doc.text(noteLines, margin, y);
  }

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `CalcVora (${slug ? `https://calcvora.com/${slug}` : 'https://calcvora.com'}) — Page ${i} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  return doc;
}

export function exportCalculatorPdf(payload) {
  const doc = buildCalculatorPdfDocument(payload);
  const safeSlug = (payload.slug || 'calculation').replace(/[^a-z0-9-]+/gi, '-').toLowerCase();
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `calcvora-${safeSlug}-${dateStamp}.pdf`;
  doc.save(filename);
  return filename;
}
