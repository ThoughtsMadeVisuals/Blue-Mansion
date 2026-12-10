import { describe, expect, it } from 'vitest';
import type { ItemAggRow } from '../aggregator';
import {
  buildCostingRows,
  costingToCsv,
  costsFromRows,
  lookupCost,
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
    const [row] = buildCostingRows([item('Nasi Lemak', 10, 250)], { 'Nasi Lemak': 8 });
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
    const [row] = buildCostingRows([item('Laksa', 4, 100)], {});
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
      { Latte: 4 }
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
    const rows = buildCostingRows([item('A', 10, 100), item('B', 5, 50)], { A: 3 });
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
    const csv = costingToCsv(buildCostingRows([item('Latte', 2, 30)], { Latte: 4 }));
    const parsed = Papa.parse<Record<string, unknown>>(csv, { header: true, skipEmptyLines: true });
    expect(costsFromRows(parsed.data).costs).toEqual({ Latte: 4 });
  });

  it('parses cost values', () => {
    expect(parseCostValue('1,234.50')).toBe(1234.5);
    expect(parseCostValue(-1)).toBeNull();
    expect(parseCostValue('abc')).toBeNull();
  });
});
