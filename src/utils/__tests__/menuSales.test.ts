import { describe, expect, it } from 'vitest';
import type { ParsedDataset, PosOrderLine } from '../../types/pos';
import { computeMenuSales } from '../menuSales';
import { MENU_LINES, entryOutlets, inTimeSlot, isBarOnlyMenu, normalizeItemName, parseMenu, parseMenuText } from '../menus';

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
    expect(parseMenuText('1. Mojito\n- Negroni\n\n# Bar\n1664 Kronenbourg Blanc\nMango Juice |Mango|  ')).toEqual([
      'Mojito',
      'Negroni',
      '# Bar',
      '1664 Kronenbourg Blanc',
      'Mango Juice | Mango',
    ]);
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

describe('parseMenu', () => {
  it('groups items by menu and section and merges an item printed on several menus', () => {
    const m = parseMenu([
      '# All Day Dining',
      '## Snacks',
      'Parmesan & Truffle Fries',
      '# Mangga Menu',
      '## Small Plates',
      'Parmesan Truffle Fries | Parmesan & Truffle Fries',
      'Mojito',
    ]);
    expect(m.menus).toEqual(['All Day Dining', 'Mangga Menu']);
    expect(m.sections['Mangga Menu']).toEqual(['Small Plates']);
    expect(m.entries.map((e) => e.name)).toEqual(['Parmesan & Truffle Fries', 'Mojito']);
    expect(m.entries[0].placements).toEqual([
      { menu: 'All Day Dining', section: 'Snacks', order: 2 },
      { menu: 'Mangga Menu', section: 'Small Plates', order: 5 },
    ]);
    expect(m.entries[0].names).toContain('Parmesan Truffle Fries');
  });

  it('puts items with no headers in a default menu', () => {
    const m = parseMenu(['Mojito']);
    expect(m.entries[0].placements).toEqual([{ menu: 'My Menu', section: 'Items', order: 0 }]);
  });
});

describe('Bar-only menus', () => {
  const parsed = parseMenu([
    '# Mangga Menu',
    'Mojito',
    'Latte',
    '# Beverage Menu @bar',
    'Mojito',
    'Negroni',
  ]);
  const items = parsed.entries.map((e) => ({ names: e.names.join(' | '), outlets: entryOutlets(parsed, e) }));
  const ds = dataset([
    line({ product: 'Mojito', qty: 1, outlet: 'Mangga (Day)' }),
    line({ product: 'Mojito', qty: 2, outlet: 'Indigo Bar' }),
    line({ product: 'Negroni', qty: 4, outlet: 'Mangga (Dinner)' }),
    line({ product: 'Negroni', qty: 3, outlet: 'Indigo Bar' }),
  ]);
  const qty = (outlets: Parameters<typeof computeMenuSales>[2], name: string) => {
    const r = computeMenuSales(ds, { dateFrom: '', dateTo: '' }, outlets, items);
    return { qty: r.items.find((i) => i.name === name)!.qty, offMenu: r.offMenu.length };
  };

  it('reads "@bar" after a menu name', () => {
    expect(parsed.menus).toEqual(['Mangga Menu', 'Beverage Menu']);
    expect(isBarOnlyMenu(parsed, 'Beverage Menu')).toBe(true);
    expect(isBarOnlyMenu(parsed, 'Mangga Menu')).toBe(false);
  });

  it('never counts Mangga sales of an item that is only on Bar menus', () => {
    expect(qty(['Mangga (Day)', 'Mangga (Dinner)'], 'Negroni')).toEqual({ qty: 0, offMenu: 0 });
    expect(qty(['Mangga (Day)', 'Mangga (Dinner)', 'Indigo Bar'], 'Negroni').qty).toBe(3);
  });

  it('keeps counting both outlets for an item also on a shared menu', () => {
    expect(qty(['Mangga (Day)', 'Mangga (Dinner)', 'Indigo Bar'], 'Mojito').qty).toBe(3);
  });

  it('marks every menu except the Mangga Menu as Bar only', () => {
    const printed = parseMenu(MENU_LINES);
    expect(printed.menus.filter((m) => isBarOnlyMenu(printed, m))).toEqual([
      'All Day Dining',
      'Beverage Menu',
      'Happy Hour',
      'Cool Down (Complimentary)',
    ]);
  });
});

describe('happy hour', () => {
  it('is 5pm to 7pm', () => {
    expect([16, 17, 18, 19].map((h) => inTimeSlot(h, 'happy'))).toEqual([false, true, true, false]);
    expect(inTimeSlot(16, 'other')).toBe(true);
    expect(inTimeSlot(null, 'happy')).toBe(false);
    expect(inTimeSlot(null, 'all')).toBe(true);
  });

  it('counts only orders in the chosen time slot', () => {
    const ds = dataset([
      line({ product: 'Mojito', qty: 2, hour: 17 }),
      line({ product: 'Mojito', qty: 3, hour: 18 }),
      line({ product: 'Mojito', qty: 4, hour: 20 }),
    ]);
    const qty = (slot: 'all' | 'happy' | 'other') =>
      computeMenuSales(ds, { dateFrom: '', dateTo: '' }, ['Indigo Bar'], ['Mojito'], slot).items[0].qty;
    expect([qty('all'), qty('happy'), qty('other')]).toEqual([9, 5, 4]);
  });
});

describe('printed menus', () => {
  const parsed = parseMenu(MENU_LINES);

  it('has the menus in printed order', () => {
    expect(parsed.menus).toEqual(['All Day Dining', 'Mangga Menu', 'Beverage Menu', 'Happy Hour', 'Cool Down (Complimentary)']);
  });

  it('keeps every printed item line as its own item or a deliberate repeat', () => {
    // Within a menu, each item line should map to a different item
    let menu = '';
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    const keyToEntry = new Map<string, string>();
    for (const e of parsed.entries) for (const n of e.names) keyToEntry.set(normalizeItemName(n), e.name);
    for (const line of MENU_LINES) {
      if (line.startsWith('# ')) {
        menu = line;
        seen.clear();
        continue;
      }
      if (line.startsWith('#')) continue;
      const entry = keyToEntry.get(normalizeItemName(line.split('|')[0]))!;
      const prev = seen.get(entry);
      if (prev) clashes.push(`${menu}: "${line}" merges with "${prev}"`);
      seen.set(entry, line);
    }
    expect(clashes).toEqual([]);
  });
});
