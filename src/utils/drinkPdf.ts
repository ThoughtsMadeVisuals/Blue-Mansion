import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import type { Drink, DrinkBook, Ingredient } from './drinkCosting';
import {
  UNIT_LABEL,
  costDrink,
  costPerUnit,
  formatPct,
  formatQty,
  formatUnitCost,
  isOverTarget,
  targetFor,
  usableYield,
} from './drinkCosting';

import { roundSen } from './formatters';

const BRAND = 'The Blue Mansion';
const INDIGO: [number, number, number] = [79, 70, 229];
const SLATE: [number, number, number] = [71, 85, 105];
const RED: [number, number, number] = [190, 18, 60];
const MARGIN = 14;

function rm(v: number): string {
  return `RM ${roundSen(v).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function finalY(doc: jsPDF): number {
  return (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable?.finalY ?? MARGIN;
}

/** Right-aligns the heading of every column whose cells are right-aligned. */
function alignHead(cols: number[]) {
  return (data: { section: string; column: { index: number }; cell: { styles: { halign?: unknown } } }) => {
    if (data.section !== 'body' && cols.includes(data.column.index)) data.cell.styles.halign = 'right';
  };
}

function today(): string {
  return new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

function pageHeader(doc: jsPDF, title: string, subtitle?: string): number {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...SLATE);
  doc.text(`${BRAND} · Drinks SOP & Costing`, MARGIN, 10);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(15, 23, 42);
  doc.text(title, MARGIN, 20);
  let y = 20;
  if (subtitle) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(...SLATE);
    const wrapped = doc.splitTextToSize(subtitle, doc.internal.pageSize.getWidth() - MARGIN * 2);
    doc.text(wrapped, MARGIN, 26);
    y = 26 + (wrapped.length - 1) * 4.5;
  }
  doc.setDrawColor(226, 232, 240);
  doc.line(MARGIN, y + 3, doc.internal.pageSize.getWidth() - MARGIN, y + 3);
  return y + 8;
}

function sectionTitle(doc: jsPDF, text: string, y: number): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text(text, MARGIN, y);
  return y + 3;
}

/** Ensures `needed` mm fit below y; otherwise starts a new page and returns its top. */
function ensureSpace(doc: jsPDF, y: number, needed: number): number {
  if (y + needed > doc.internal.pageSize.getHeight() - 16) {
    doc.addPage();
    return 18;
  }
  return y;
}

function addSummaryPage(doc: jsPDF, book: DrinkBook, drinks: Drink[]): void {
  let y = pageHeader(
    doc,
    'Drinks Costing Summary',
    `${drinks.length} drink${drinks.length === 1 ? '' : 's'} · cost % in red is above that drink's target · prices before SST & service charge · generated ${today()}`
  );

  const rows = drinks.map((d, i) => {
    const c = costDrink(d, book.ingredients);
    return {
      cells: [
        String(i + 1),
        d.name,
        d.category || '—',
        rm(c.totalCost),
        c.sellingPrice > 0 ? rm(c.sellingPrice) : '—',
        formatPct(c.costPct),
        formatPct(targetFor(d, book)),
        c.sellingPrice > 0 ? rm(c.grossProfit) : '—',
      ],
      over: isOverTarget(c, targetFor(d, book)),
    };
  });

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['#', 'Drink', 'Category', 'Cost', 'Selling price', 'Cost %', 'Target', 'Gross profit']],
    body: rows.map((r) => r.cells),
    theme: 'striped',
    headStyles: { fillColor: INDIGO, fontSize: 9 },
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      0: { cellWidth: 9, halign: 'right' },
      3: { halign: 'right', cellWidth: 'wrap' },
      4: { halign: 'right', cellWidth: 'wrap' },
      5: { halign: 'right', cellWidth: 'wrap' },
      6: { halign: 'right', cellWidth: 'wrap' },
      7: { halign: 'right', cellWidth: 'wrap' },
    },
    didParseCell: (data) => {
      alignHead([0, 3, 4, 5, 6, 7])(data);
      if (data.section === 'body' && data.column.index === 5 && rows[data.row.index]?.over) {
        data.cell.styles.textColor = RED;
        data.cell.styles.fontStyle = 'bold';
      }
    },
  });

  y = finalY(doc) + 5;
  const priced = drinks
    .map((d) => ({ c: costDrink(d, book.ingredients), target: targetFor(d, book) }))
    .filter(({ c }) => c.sellingPrice > 0);
  if (priced.length > 0) {
    const avg = priced.reduce((s, { c }) => s + (c.costPct ?? 0), 0) / priced.length;
    const over = priced.filter(({ c, target }) => isOverTarget(c, target)).length;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...SLATE);
    doc.text(
      `Average cost: ${formatPct(avg)} · ${over} of ${priced.length} priced drinks above their target (shown in red).`,
      MARGIN,
      y
    );
  }
}

function addDrinkPage(doc: jsPDF, book: DrinkBook, drink: Drink): void {
  const c = costDrink(drink, book.ingredients);
  const facts = [
    drink.category && `Category: ${drink.category}`,
    drink.glassware && `Glass: ${drink.glassware}`,
    drink.garnish && `Garnish: ${drink.garnish}`,
  ]
    .filter(Boolean)
    .join('   ·   ');
  let y = pageHeader(doc, drink.name, facts || undefined);

  // Headline numbers
  const boxes: Array<[string, string, boolean]> = [
    ['Cost per drink', rm(c.totalCost), false],
    ['Selling price', c.sellingPrice > 0 ? rm(c.sellingPrice) : 'Not set', false],
    [`Cost % (target ${formatPct(targetFor(drink, book))})`, formatPct(c.costPct), isOverTarget(c, targetFor(drink, book))],
    ['Gross profit', c.sellingPrice > 0 ? rm(c.grossProfit) : '—', false],
  ];
  const pageW = doc.internal.pageSize.getWidth();
  const gap = 3;
  const boxW = (pageW - MARGIN * 2 - gap * 3) / 4;
  boxes.forEach(([label, value, warn], i) => {
    const x = MARGIN + i * (boxW + gap);
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(x, y, boxW, 16, 2, 2, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...SLATE);
    doc.text(label.toUpperCase(), x + 3, y + 5.5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    if (warn) doc.setTextColor(...RED);
    else doc.setTextColor(15, 23, 42);
    doc.text(value, x + 3, y + 12.5);
  });
  y += 23;

  y = sectionTitle(doc, 'Recipe & ingredient cost', y);
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Ingredient', 'Amount', 'Unit cost', 'Cost', 'Share']],
    body: c.lines.map((l) => [
      l.missing ? 'Missing ingredient (deleted)' : l.name,
      formatQty(l.quantity, l.unit),
      l.missing ? '—' : formatUnitCost(l.costPerUnit, l.unit),
      rm(l.cost),
      c.totalCost > 0 ? `${((l.cost / c.totalCost) * 100).toFixed(0)}%` : '—',
    ]),
    foot: [['Total cost per drink', '', '', rm(c.totalCost), c.totalCost > 0 ? '100%' : '']],
    theme: 'grid',
    headStyles: { fillColor: INDIGO, fontSize: 9 },
    footStyles: { fillColor: [241, 245, 249], textColor: [15, 23, 42], fontSize: 9 },
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      1: { halign: 'right', cellWidth: 'wrap' },
      2: { halign: 'right', cellWidth: 'wrap' },
      3: { halign: 'right', cellWidth: 'wrap' },
      4: { halign: 'right', cellWidth: 16 },
    },
    didParseCell: alignHead([1, 2, 3, 4]),
  });
  y = finalY(doc) + 9;

  const pageInner = pageW - MARGIN * 2;
  if (drink.steps.length > 0) {
    y = ensureSpace(doc, y, 20);
    y = sectionTitle(doc, 'Method (SOP)', y) + 4;
    doc.setFontSize(9.5);
    drink.steps.forEach((step, i) => {
      const lines = doc.splitTextToSize(step, pageInner - 9);
      y = ensureSpace(doc, y, lines.length * 4.6 + 2);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...INDIGO);
      doc.text(`${i + 1}.`, MARGIN, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(15, 23, 42);
      doc.text(lines, MARGIN + 7, y);
      y += lines.length * 4.6 + 2;
    });
    y += 4;
  }

  if (drink.notes.trim()) {
    const lines = doc.splitTextToSize(drink.notes.trim(), pageInner);
    y = ensureSpace(doc, y, 14);
    y = sectionTitle(doc, 'Notes', y) + 4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    for (const line of lines) {
      y = ensureSpace(doc, y, 5);
      doc.text(line, MARGIN, y);
      y += 4.6;
    }
  }
}

function addIngredientPage(doc: jsPDF, ingredients: Ingredient[], onlyUsed: boolean): void {
  const y = pageHeader(
    doc,
    'Ingredient Price List',
    `${ingredients.length} ingredient${ingredients.length === 1 ? '' : 's'} · ${
      onlyUsed ? 'the ones the drinks in this PDF use' : 'every ingredient in the list'
    }`
  );
  const sorted = [...ingredients].sort((a, b) => a.name.localeCompare(b.name));
  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN, right: MARGIN },
    head: [['Ingredient', 'Pack size', 'Pack price', 'Yield', 'Cost per unit', 'Supplier']],
    body: sorted.map((i) => [
      i.name,
      `${i.packSize} ${UNIT_LABEL[i.unit]}${i.unit === 'pc' && i.packSize !== 1 ? 's' : ''}`,
      rm(i.packPrice),
      usableYield(i) < 1 ? `${Math.round(usableYield(i) * 1000) / 10}%` : '—',
      formatUnitCost(costPerUnit(i), i.unit),
      i.supplier || '—',
    ]),
    theme: 'striped',
    headStyles: { fillColor: INDIGO, fontSize: 9 },
    styles: { fontSize: 9, cellPadding: 2 },
    columnStyles: {
      1: { halign: 'right', cellWidth: 'wrap' },
      2: { halign: 'right', cellWidth: 'wrap' },
      3: { halign: 'right', cellWidth: 'wrap' },
      4: { halign: 'right', cellWidth: 'wrap' },
    },
    didParseCell: alignHead([1, 2, 3, 4]),
  });
}

function addFooters(doc: jsPDF): void {
  const n = doc.getNumberOfPages();
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();
  for (let p = 1; p <= n; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`Generated ${today()}`, MARGIN, h - 8);
    doc.text(`Page ${p} of ${n}`, w - MARGIN, h - 8, { align: 'right' });
  }
}

export type PriceListOption = 'used' | 'all' | 'none';

export interface PdfOptions {
  /** Drinks to include, by ID; leave out for every drink */
  drinkIds?: string[];
  /** Start with the costing summary table */
  summary: boolean;
  /** Ingredient price list at the end: only what the chosen drinks use, all, or none */
  priceList: PriceListOption;
  /** Used in the file name, e.g. a category */
  label?: string;
}

export const ALL_DRINKS_PDF: PdfOptions = { summary: true, priceList: 'all' };

function pickDrinks(book: DrinkBook, ids?: string[]): Drink[] {
  const wanted = ids ? new Set(ids) : null;
  return book.drinks
    .filter((d) => !wanted || wanted.has(d.id))
    .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}

/** Builds the PDF: an optional summary, one page per chosen drink, and an optional price list. */
export function buildDrinksPdf(book: DrinkBook, options: PdfOptions = ALL_DRINKS_PDF): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const drinks = pickDrinks(book, options.drinkIds);
  let first = true;
  const nextPage = () => {
    if (!first) doc.addPage();
    first = false;
  };
  if (options.summary && drinks.length > 0) {
    nextPage();
    addSummaryPage(doc, book, drinks);
  }
  for (const d of drinks) {
    nextPage();
    addDrinkPage(doc, book, d);
  }
  if (options.priceList !== 'none') {
    const used = new Set(drinks.flatMap((d) => d.lines.map((l) => l.ingredientId)));
    const ingredients =
      options.priceList === 'all' ? book.ingredients : book.ingredients.filter((i) => used.has(i.id));
    if (ingredients.length > 0) {
      nextPage();
      addIngredientPage(doc, ingredients, options.priceList === 'used');
    }
  }
  addFooters(doc);
  return doc;
}

function safeFileName(s: string): string {
  return s.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') || 'drink';
}

export function pdfFileName(book: DrinkBook, options: PdfOptions): string {
  const date = new Date().toISOString().slice(0, 10);
  const drinks = pickDrinks(book, options.drinkIds);
  if (drinks.length === 1 && !options.summary) return `SOP_${safeFileName(drinks[0].name)}_${date}.pdf`;
  const all = !options.drinkIds || drinks.length === book.drinks.length;
  const part = all ? '' : `_${safeFileName(options.label ?? `${drinks.length}_drinks`)}`;
  return `Blue_Mansion_Drinks_SOP_Costing${part}_${date}.pdf`;
}

export function downloadDrinksPdf(book: DrinkBook, options: PdfOptions = ALL_DRINKS_PDF): void {
  buildDrinksPdf(book, options).save(pdfFileName(book, options));
}
