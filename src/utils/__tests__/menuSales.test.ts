import { describe, expect, it } from 'vitest';
import type { ParsedDataset, PosOrderLine } from '../../types/pos';
import { computeMenuSales } from '../menuSales';
import { MENU_ITEMS, menuItemNames, normalizeItemName, parseMenuText } from '../menus';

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

  it('ignores serving words such as Hot, Iced, Glass and Bottle', () => {
    expect(normalizeItemName('Latte (Iced)')).toBe(normalizeItemName('Latte'));
    expect(normalizeItemName('Iced Latte')).toBe('latte');
    expect(normalizeItemName('Angove Long Row Chardonnay - Glass')).toBe(normalizeItemName('Angove Long Row Chardonnay'));
    expect(normalizeItemName('Teh Tarik Crème Brûlée')).toBe(normalizeItemName('Teh Tarik Creme Brulee'));
  });

  it('parses one item per line, dropping bullets, numbers and duplicates', () => {
    expect(parseMenuText('1. Mojito\n- Negroni\n\n• mojito\nOld Fashioned')).toEqual(['Mojito', 'Negroni', 'Old Fashioned']);
    expect(parseMenuText('Mango Juice |Mango|  \nmango juice')).toEqual(['Mango Juice | Mango']);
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

  it('counts every POS name listed after | for the same menu item', () => {
    const r = computeMenuSales(
      dataset([
        line({ product: '[J1] Mango', qty: 2, hour: 13 }),
        line({ product: 'Mango Juice', qty: 1, hour: 14 }),
        line({ product: '[KM6] Boocha Mango', qty: 4, hour: 15 }),
        line({ product: 'Latte (Iced)', qty: 3 }),
        line({ product: 'Hot Latte', qty: 2 }),
      ]),
      { dateFrom: '', dateTo: '' },
      ['Indigo Bar'],
      ['Mango Juice | Mango', 'Boocha Mango', 'Latte']
    );
    expect(r.items.map((i) => [i.name, i.qty])).toEqual([
      ['Latte', 5],
      ['Boocha Mango', 4],
      ['Mango Juice', 3],
    ]);
    expect(r.offMenu).toEqual([]);
  });

  it('splits the same menu between Mangga and the Bar', () => {
    const shared = dataset([
      line({ product: 'Mojito', qty: 2, outlet: 'Mangga (Dinner)', hour: 19 }),
      line({ product: 'Mojito', qty: 5, outlet: 'Indigo Bar', hour: 21 }),
    ]);
    const at = (outlets: Parameters<typeof computeMenuSales>[2]) =>
      computeMenuSales(shared, { dateFrom: '', dateTo: '' }, outlets, ['Mojito'])
        .items[0];
    expect(at(['Mangga (Dinner)']).qty).toBe(2);
    expect(at(['Indigo Bar']).qty).toBe(5);
    const both = at(['Mangga (Dinner)', 'Indigo Bar']);
    expect(both.qty).toBe(7);
    expect(both.peakHour?.hour).toBe(21);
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

describe('printed menu', () => {
  it('has no item names that collide', () => {
    const owner = new Map<string, string>();
    const clashes: string[] = [];
    for (const entry of MENU_ITEMS) {
      const [display, ...aliases] = menuItemNames(entry);
      for (const n of [display, ...aliases]) {
        const key = normalizeItemName(n);
        const prev = owner.get(key);
        if (prev && prev !== display) clashes.push(`${n} (${display} vs ${prev})`);
        else owner.set(key, display);
      }
    }
    expect(clashes).toEqual([]);
  });
});
