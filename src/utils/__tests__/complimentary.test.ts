import { describe, expect, it } from 'vitest';
import type { ParsedDataset, PosOrderLine } from '../../types/pos';
import { computeComplimentary, isComplimentaryLine } from '../complimentary';
import { COMPLIMENTARY_MENU, MENU_LINES, entriesOnMenu, parseMenu } from '../menus';

let seq = 0;
const line = (p: Partial<PosOrderLine>): PosOrderLine => ({
  id: String(++seq),
  orderRef: `O${seq}`,
  orderDate: null,
  dateKey: '2026-11-01',
  hour: 18,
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
  subtotal: 0,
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

const coolDown = entriesOnMenu(parseMenu(MENU_LINES), COMPLIMENTARY_MENU);

describe('complimentary drinks', () => {
  it('lists the seven Cool Down drinks', () => {
    expect(coolDown.map((e) => e.name)).toEqual([
      'Kwai Feh Lemongrass',
      'Margarita',
      'Tequila Sunrise',
      'Cosmopolitan',
      'Mojito',
      'Caipiroska',
      'Amaretto Sour',
    ]);
  });

  it('treats RM 0 lines with a quantity as complimentary, but not refunds or paid lines', () => {
    expect(isComplimentaryLine(line({}))).toBe(true);
    expect(isComplimentaryLine(line({ subtotal: 45 }))).toBe(false);
    expect(isComplimentaryLine(line({ qty: -1, isRefund: true }))).toBe(false);
    expect(isComplimentaryLine(line({ qty: 0 }))).toBe(false);
  });

  it('counts free drinks per item, outlet and receipt, and prices them at the average paid price', () => {
    const r = computeComplimentary(
      dataset([
        line({ orderRef: 'A', product: 'Mojito', qty: 2 }),
        line({ orderRef: 'B', product: 'Kwafei Lemongrass', qty: 1, outlet: 'Mangga (Dinner)' }),
        line({ orderRef: 'B', product: 'Kwafei Lemongrass', qty: 1, outlet: 'Mangga (Dinner)' }),
        line({ orderRef: 'C', product: 'Mojito', qty: 1, subtotal: 45 }),
        line({ orderRef: 'D', product: 'Mojito', qty: 1, subtotal: 40 }),
        line({ orderRef: 'E', product: 'Oat Milk', qty: 1 }),
        line({ orderRef: 'F', product: 'Mojito', qty: 5, orderStatus: 'cancelled' }),
      ]),
      { dateFrom: '', dateTo: '' },
      ['Indigo Bar', 'Mangga (Dinner)'],
      coolDown
    );
    const mojito = r.menuRows.find((x) => x.name === 'Mojito')!;
    expect(mojito.qty).toBe(2);
    expect(mojito.bar).toBe(2);
    expect(mojito.avgPaidPrice).toBe(42.5);
    const kwai = r.menuRows.find((x) => x.name === 'Kwai Feh Lemongrass')!;
    expect([kwai.qty, kwai.mangga, kwai.receipts]).toEqual([2, 2, 1]);
    expect(r.menuQty).toBe(4);
    expect(r.menuReceipts).toBe(2);
    expect(r.estimatedValue).toBe(85);
    expect(r.unpricedQty).toBe(2);
    expect(r.otherRows.map((x) => [x.name, x.qty])).toEqual([['Oat Milk', 1]]);
    expect(r.hourly[18]).toBe(4);
  });

  it('lists free Cool Down drinks keyed in at Mangga as other items when the card is Bar only', () => {
    const r = computeComplimentary(
      dataset([
        line({ product: 'Mojito', qty: 2, outlet: 'Indigo Bar' }),
        line({ product: 'Mojito', qty: 1, outlet: 'Mangga (Day)' }),
      ]),
      { dateFrom: '', dateTo: '' },
      ['Indigo Bar', 'Mangga (Day)'],
      coolDown,
      ['Indigo Bar']
    );
    expect(r.menuQty).toBe(2);
    expect(r.menuRows.find((x) => x.name === 'Mojito')!.mangga).toBe(0);
    expect(r.otherRows.map((x) => [x.name, x.mangga])).toEqual([['Mojito', 1]]);
  });
});
