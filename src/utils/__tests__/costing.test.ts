import { describe, expect, it } from 'vitest';
import type { ItemAggRow } from '../aggregator';
import {
  buildCostingRows,
  costingToCsv,
  costsFromRows,
  lookupCost,
  manualResolver,
  makeCostResolver,
  menuCostFigures,
  costsFromTable,
  parseCostValue,
  summarizeCosting,
} from '../costing';

const item = (product: string, qty: number, sales: number, extra: Partial<ItemAggRow> = {}): ItemAggRow => ({
  product,
  category: 'Food',
  foodBev: 'Food',
  outletSales: {},
  outletQty: {},
  totalQty: qty,
  totalSales: sales,
  ...extra,
});

describe('costing', () => {
  it('puts qty, average selling price and cost side by side', () => {
    const [row] = buildCostingRows([item('Nasi Lemak', 10, 250)], manualResolver({ 'Nasi Lemak': 8 }));
    expect(row.qty).toBe(10);
    expect(row.avgPrice).toBe(25);
    expect(row.unitCost).toBe(8);
    expect(row.totalCost).toBe(80);
    expect(row.unitProfit).toBe(17);
    expect(row.grossProfit).toBe(170);
    expect(row.costPct).toBeCloseTo(0.32);
    expect(row.marginPct).toBeCloseTo(0.68);
  });

  it('leaves cost figures empty when an item has no cost', () => {
    const [row] = buildCostingRows([item('Laksa', 4, 100)], manualResolver({}));
    expect(row.unitCost).toBeNull();
    expect(row.totalCost).toBeNull();
    expect(row.costPct).toBeNull();
  });

  it('merges an item sold under several categories and skips discounts', () => {
    const rows = buildCostingRows(
      [
        item('Latte', 3, 45, { category: 'Bar', foodBev: 'Beverage' }),
        item('Latte', 7, 105, { category: 'Cafe', foodBev: 'Beverage' }),
        item('[DISC3] Discount', 1, -20, { foodBev: 'Discount' }),
      ],
      manualResolver({ Latte: 4 })
    );
    expect(rows).toHaveLength(1);
    expect(rows[0].qty).toBe(10);
    expect(rows[0].sales).toBe(150);
    expect(rows[0].category).toBe('Cafe');
    expect(rows[0].totalCost).toBe(40);
  });

  it('matches costs loosely by name, ignoring case and product codes', () => {
    expect(lookupCost('[J4] Watermelon', { watermelon: 3 })).toBe(3);
    expect(lookupCost('Iced  Latte', { 'iced latte': 5 })).toBe(5);
    expect(lookupCost('Mocha', { Latte: 5 })).toBeNull();
  });

  it('summarises only items that have a cost', () => {
    const rows = buildCostingRows([item('A', 10, 100), item('B', 5, 50)], manualResolver({ A: 3 }));
    const s = summarizeCosting(rows);
    expect(s.costedSales).toBe(100);
    expect(s.uncostedSales).toBe(50);
    expect(s.totalCost).toBe(30);
    expect(s.grossProfit).toBe(70);
    expect(s.costPct).toBeCloseTo(0.3);
    expect(s.missingItems).toBe(1);
  });

  it('reads item and unit cost columns from an imported sheet', () => {
    const result = costsFromRows([
      { Item: 'Latte', 'Unit Cost (RM)': 'RM 4.50', 'Total Cost (RM)': '45' },
      { Item: 'Mocha', 'Unit Cost (RM)': '' },
      { Item: '', 'Unit Cost (RM)': '3' },
    ]);
    expect(result.costs).toEqual({ Latte: 4.5 });
    expect(result.costColumn).toBe('Unit Cost (RM)');
    expect(result.skipped).toBe(2);
  });

  it('reads an Odoo product export (Name + Cost)', () => {
    const result = costsFromRows([{ Name: 'Latte', Cost: 4, 'Sales Price': 15 }]);
    expect(result.costs).toEqual({ Latte: 4 });
  });

  it('rejects a sheet without a cost column', () => {
    expect(() => costsFromRows([{ Item: 'Latte', Price: 15 }])).toThrow(/cost column/);
  });

  it('round-trips the downloaded CSV back into costs', async () => {
    const Papa = (await import('papaparse')).default;
    const csv = costingToCsv(buildCostingRows([item('Latte', 2, 30)], manualResolver({ Latte: 4 })));
    const parsed = Papa.parse<Record<string, unknown>>(csv, { header: true, skipEmptyLines: true });
    const back = costsFromRows(parsed.data);
    expect(back.kind).toBe('overrides');
    expect(back.costs).toEqual({ Latte: 4 });
  });

  it('parses cost values', () => {
    expect(parseCostValue('1,234.50')).toBe(1234.5);
    expect(parseCostValue(-1)).toBeNull();
    expect(parseCostValue('abc')).toBeNull();
  });

  it('reads an inventory report: title rows, category headings, Name column', () => {
    const result = costsFromTable([
      ['MANGGA INVENTORY REPORT – SEPTEMBER 2026', '', '', ''],
      ['', '', '', ''],
      ['Product', 'Name', 'Cost Price (RM)', 'Selling Price (RM)', 'Quantity On Hand', 'Sales Value'],
      ['Beer', '', '', ''],
      ['', '(M) Tiger Beer (Bottle)', 9.1, '', 111, ''],
      ['House Wines', '', '', ''],
      ['', '(MB) Angove Long Row Shiraz', 52, '', '', ''],
      ['', '', '', ''],
    ]);
    expect(result.kind).toBe('sheet');
    expect(result.itemColumn).toBe('Name');
    expect(result.items).toEqual([
      { name: '(M) Tiger Beer (Bottle)', category: 'Beer', cost: 9.1 },
      { name: '(MB) Angove Long Row Shiraz', category: 'House Wines', cost: 52 },
    ]);
  });
});

describe('stock list costs', () => {
  const sheet = {
    fileName: 'inv.xlsx',
    importedAt: '',
    items: [
      { name: '(M) Tiger Beer (Bottle)', category: 'Beer', cost: 9.1 },
      { name: '(M) Apple Basil (T-KOMBUCHA)', category: 'Boocha', cost: 9.5 },
      { name: '(M) Boocha Essential - Pineapple Turmeric', category: 'Boocha', cost: 7.7 },
      { name: '(M) Coke', category: 'Soft Drinks', cost: 2 },
      { name: '(M) Coke Zero', category: 'Soft Drinks', cost: 2.2 },
      { name: '(M) Jameson Whiskey', category: 'Liquor', cost: 230 },
      { name: '(MB) Angove Long Row Shiraz', category: 'House Wines', cost: 50 },
      { name: 'Watermelon', category: 'Fruits', cost: 5 },
      { name: 'Fresh Milk 1ltr', category: 'Bar Ingredients', cost: 7.7 },
    ],
  };
  const servings = { glassesPerBottle: 5, shotsPerBottle: 23 };
  const resolve = makeCostResolver({}, sheet, servings);

  it('uses the bottle cost for drinks sold by the bottle', () => {
    expect(resolve('Tiger Beer', 18)?.cost).toBe(9.1);
    expect(resolve('Coke', 8)?.cost).toBe(2);
    expect(resolve('Diet Coke', 8)?.cost).toBe(2.2); // menu: "Diet Coke | Coke Zero"
  });

  it('matches names worded differently, via the menu names', () => {
    expect(resolve('T Kombucha Apple Basil', 20)?.cost).toBe(9.5);
    expect(resolve('Pineapple Turmeric', 20)?.cost).toBe(7.7);
    expect(resolve('Jameson', 30)?.source).toBe('stock');
  });

  it('does not give a bucket the cost of one bottle', () => {
    expect(resolve('Tiger Beer Bucket of 5', 80)).toBeNull();
  });

  it('splits wine and spirit bottles into glasses and shots', () => {
    expect(resolve('Angove Long Row Shiraz (Glass)', 30)?.cost).toBe(10);
    expect(resolve('Angove Long Row Shiraz (Bottle)', 150)?.cost).toBe(50);
    // No word in the name: below the bottle cost means a glass
    expect(resolve('Angove Long Row Shiraz', 30)?.cost).toBe(10);
    expect(resolve('Jameson', 30)?.cost).toBeCloseTo(10);
    expect(resolve('Jameson Double', 55)?.cost).toBeCloseTo(20);
  });

  it('never matches raw ingredients', () => {
    expect(resolve('[J4] Watermelon', 16)).toBeNull();
  });

  it('typed-in costs come first', () => {
    const r = makeCostResolver({ 'Tiger Beer': 8 }, sheet, servings);
    expect(r('Tiger Beer', 18)).toEqual({ cost: 8, source: 'manual' });
  });

  it('costs a menu item sold by the glass and by the bottle line by line', () => {
    const f = menuCostFigures(
      {
        name: 'Angove Long Row Shiraz',
        qty: 6,
        sales: 330,
        byPos: {
          'Angove Long Row Shiraz (Glass)': { qty: 5, sales: 150 },
          'Angove Long Row Shiraz (Bottle)': { qty: 1, sales: 180 },
        },
      },
      resolve
    );
    expect(f.totalCost).toBe(5 * 10 + 50);
    expect(f.costSource).toBe('stock');
  });
});
