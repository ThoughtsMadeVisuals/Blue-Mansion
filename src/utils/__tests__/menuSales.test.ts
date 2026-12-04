import { describe, expect, it } from 'vitest';
import type { ParsedDataset, PosOrderLine } from '../../types/pos';
import { computeMenuSales } from '../menuSales';
import { normalizeItemName, parseMenuText } from '../menus';

let seq = 0;
const line = (p: Partial<PosOrderLine>): PosOrderLine => ({
  id: String(++seq),
  orderRef: `O${seq}`,
  orderDate: null,
  dateKey: '2026-11-01',
  hour: 12,
  rawConfig: '',
  outlet: 'Indigo Bar',
  sourceFile: 'f',
  orderKey: `O${seq}`,
  receipt: `R${seq}`,
  orderStatus: 'valid',
  isRefund: false,
  guests: null,
  product: 'Mojito',
  category: 'Bar',
  foodBev: 'Beverage',
  qty: 1,
  subtotal: 30,
  sourceType: 'csv_xlsx',
  ...p,
});

const dataset = (lines: PosOrderLine[]): ParsedDataset => ({
  lines,
  pdfPayments: [],
  pdfDailySessions: [],
  capabilities: {
    hasHourly: true,
    hasDailyItems: true,
    hasDailyPayments: false,
    hasGuests: false,
    hasOrderLevelTransactions: true,
    sourceFiles: [],
  },
  warnings: [],
});

describe('menu item matching', () => {
  it('ignores case, punctuation and leading POS codes', () => {
    expect(normalizeItemName('[SW3] Virgin Colada "Coconut"')).toBe(normalizeItemName('Virgin Colada Coconut'));
    expect(normalizeItemName('(TBM) Mojito')).toBe('mojito');
  });

  it('parses one item per line, dropping bullets, numbers and duplicates', () => {
    expect(parseMenuText('1. Mojito\n- Negroni\n\n• mojito\nOld Fashioned')).toEqual(['Mojito', 'Negroni', 'Old Fashioned']);
  });
});

describe('computeMenuSales', () => {
  const ds = dataset([
    line({ product: '(TBM) Mojito', qty: 2, hour: 20 }),
    line({ product: 'Mojito', qty: 3, hour: 21 }),
    line({ product: 'Mojito', qty: 1, hour: 20 }),
    line({ product: 'Mojito', qty: -1, hour: 21, isRefund: true }),
    line({ product: 'Mojito', qty: 9, orderStatus: 'cancelled' }),
    line({ product: 'Mojito', qty: 9, outlet: 'Mangga (Day)' }),
    line({ product: 'Mojito', qty: 9, dateKey: '2026-10-01' }),
    line({ product: 'Gin Tonic', qty: 4, hour: 22 }),
  ]);

  it('counts units per menu item and finds the best hour', () => {
    const r = computeMenuSales(ds, { dateFrom: '2026-11-01', dateTo: '' }, ['Indigo Bar'], ['Mojito', 'Negroni']);
    const mojito = r.items.find((i) => i.name === 'Mojito')!;
    expect(mojito.qty).toBe(5);
    expect(mojito.hourly[20].qty).toBe(3);
    expect(mojito.hourly[21].qty).toBe(2);
    expect(mojito.peakHour?.hour).toBe(20);
    expect(r.items.find((i) => i.name === 'Negroni')!.qty).toBe(0);
    expect(r.offMenu.map((i) => i.name)).toEqual(['Gin Tonic']);
    expect(r.totalQty).toBe(5);
  });

  it('lists every item sold when the menu list is empty', () => {
    const r = computeMenuSales(ds, { dateFrom: '2026-11-01', dateTo: '' }, ['Indigo Bar'], []);
    expect(r.items.map((i) => [i.name, i.qty])).toEqual([
      ['(TBM) Mojito', 5],
      ['Gin Tonic', 4],
    ]);
    expect(r.offMenu).toEqual([]);
  });
});
