import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import type { FoodBevType } from '../types/pos';
import type { ItemAggRow } from './aggregator';

/** Unit cost (RM per item sold), keyed by the exact item name used in the POS. */
export type ItemCosts = Record<string, number>;

const STORAGE_KEY = 'bluemansion_pos_item_costs_v1';
const TARGET_KEY = 'bluemansion_pos_target_cost_pct_v1';
export const DEFAULT_TARGET_COST_PCT = 35;

/** Types that are not real products, so they have no cost. */
export const NON_COSTED_TYPES: FoodBevType[] = ['Discount'];

export interface CostingRow {
  product: string;
  category: string;
  foodBev: FoodBevType;
  qty: number;
  sales: number;
  /** Average selling price per item actually charged (sales ÷ qty) */
  avgPrice: number;
  unitCost: number | null;
  /** Total cost of what was sold (unit cost × qty) */
  totalCost: number | null;
  unitProfit: number | null;
  grossProfit: number | null;
  /** Cost as a share of sales, 0-1 */
  costPct: number | null;
  /** Gross profit as a share of sales, 0-1 */
  marginPct: number | null;
}

export interface CostingSummary {
  items: number;
  costedItems: number;
  missingItems: number;
  /** Sales of the items that have a cost */
  costedSales: number;
  /** Sales of the items still missing a cost */
  uncostedSales: number;
  totalCost: number;
  grossProfit: number;
  costPct: number | null;
  marginPct: number | null;
}

/** Lower-case, drop a leading "[CODE]" and squeeze spaces, for loose matching. */
export function normalizeItemName(name: string): string {
  return name
    .toLowerCase()
    .replace(/^\s*\[[^\]]*\]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Find the cost for an item: exact name first, then a loose match. */
export function lookupCost(product: string, costs: ItemCosts): number | null {
  if (Object.prototype.hasOwnProperty.call(costs, product)) return costs[product];
  const target = normalizeItemName(product);
  if (!target) return null;
  for (const [name, cost] of Object.entries(costs)) {
    if (normalizeItemName(name) === target) return cost;
  }
  return null;
}

/**
 * One row per item name (an item sold under several categories is merged),
 * with its quantity, average selling price and cost side by side.
 */
export function buildCostingRows(items: ItemAggRow[], costs: ItemCosts): CostingRow[] {
  const merged = new Map<string, { row: ItemAggRow; qty: number; sales: number; best: number }>();
  for (const item of items) {
    if (NON_COSTED_TYPES.includes(item.foodBev)) continue;
    const prev = merged.get(item.product);
    if (!prev) {
      merged.set(item.product, { row: item, qty: item.totalQty, sales: item.totalSales, best: item.totalSales });
      continue;
    }
    prev.qty += item.totalQty;
    prev.sales += item.totalSales;
    // Show the category the item sells most under
    if (item.totalSales > prev.best) {
      prev.row = item;
      prev.best = item.totalSales;
    }
  }

  return Array.from(merged.values()).map(({ row, qty, sales }) => ({
    product: row.product,
    category: row.category,
    foodBev: row.foodBev,
    ...costFigures(qty, sales, lookupCost(row.product, costs)),
  }));
}

export type CostFigures = Omit<CostingRow, 'product' | 'category' | 'foodBev'>;

/** Selling price, cost and profit figures for one item. */
export function costFigures(qty: number, sales: number, unitCost: number | null): CostFigures {
  const avgPrice = qty !== 0 ? sales / qty : 0;
  const totalCost = unitCost === null ? null : unitCost * qty;
  const grossProfit = totalCost === null ? null : sales - totalCost;
  return {
    qty,
    sales,
    avgPrice,
    unitCost,
    totalCost,
    unitProfit: unitCost === null ? null : avgPrice - unitCost,
    grossProfit,
    costPct: totalCost === null || sales === 0 ? null : totalCost / sales,
    marginPct: grossProfit === null || sales === 0 ? null : grossProfit / sales,
  };
}

/** Cost of a menu item: its menu name first, then any POS name it sold under. */
export function menuItemCost(name: string, posNames: string[], costs: ItemCosts): number | null {
  const own = lookupCost(name, costs);
  if (own !== null) return own;
  for (const n of posNames) {
    const c = lookupCost(n, costs);
    if (c !== null) return c;
  }
  return null;
}

export function summarizeCosting(rows: Pick<CostingRow, 'sales' | 'totalCost'>[]): CostingSummary {
  let costedSales = 0;
  let uncostedSales = 0;
  let totalCost = 0;
  let costedItems = 0;
  for (const r of rows) {
    if (r.totalCost === null) {
      uncostedSales += r.sales;
      continue;
    }
    costedItems += 1;
    costedSales += r.sales;
    totalCost += r.totalCost;
  }
  const grossProfit = costedSales - totalCost;
  return {
    items: rows.length,
    costedItems,
    missingItems: rows.length - costedItems,
    costedSales,
    uncostedSales,
    totalCost,
    grossProfit,
    costPct: costedSales !== 0 ? totalCost / costedSales : null,
    marginPct: costedSales !== 0 ? grossProfit / costedSales : null,
  };
}

// ---------------------------------------------------------------------------
// Import / export
// ---------------------------------------------------------------------------

const ITEM_HEADERS = ['item', 'product', 'item name', 'product name', 'menu item', 'display name', 'name'];
const COST_HEADERS = [
  'unit cost',
  'unit cost (rm)',
  'cost per unit',
  'cost price',
  'cost (rm)',
  'food cost',
  'standard price',
  'cost',
];

const norm = (h: string) => h.trim().toLowerCase().replace(/[\s_]+/g, ' ');

function pickColumn(headers: string[], candidates: string[]): string | undefined {
  for (const cand of candidates) {
    const found = headers.find((h) => norm(h) === cand);
    if (found) return found;
  }
  for (const cand of candidates) {
    const found = headers.find((h) => norm(h).includes(cand));
    if (found) return found;
  }
  return undefined;
}

export function parseCostValue(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? value : null;
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/rm/gi, '').replace(/,/g, '').trim();
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export interface CostImportResult {
  costs: ItemCosts;
  itemColumn: string;
  costColumn: string;
  rowsRead: number;
  skipped: number;
}

/** Read item names and unit costs from spreadsheet rows. */
export function costsFromRows(rows: Record<string, unknown>[]): CostImportResult {
  const headers = rows.length > 0 ? Object.keys(rows[0]) : [];
  const itemColumn = pickColumn(headers, ITEM_HEADERS);
  // Never read the cost from the same column as the item, or from totals
  const costColumn = pickColumn(
    headers.filter((h) => h !== itemColumn && !/total/i.test(h)),
    COST_HEADERS
  );
  if (!itemColumn || !costColumn) {
    throw new Error(
      `Could not find an item column and a cost column. Use headers like "Item" and "Unit Cost". Found: ${headers.slice(0, 8).join(', ') || 'no headers'}`
    );
  }
  const costs: ItemCosts = {};
  let skipped = 0;
  for (const row of rows) {
    const name = String(row[itemColumn] ?? '').trim();
    const cost = parseCostValue(row[costColumn]);
    if (!name || cost === null) {
      skipped += 1;
      continue;
    }
    costs[name] = cost;
  }
  return { costs, itemColumn, costColumn, rowsRead: rows.length, skipped };
}

export async function parseCostFile(file: File): Promise<CostImportResult> {
  const ext = file.name.split('.').pop()?.toLowerCase();
  if (ext === 'csv') {
    const parsed = Papa.parse<Record<string, unknown>>(await file.text(), {
      header: true,
      skipEmptyLines: true,
    });
    return costsFromRows(parsed.data);
  }
  if (ext === 'xlsx' || ext === 'xls') {
    const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    return costsFromRows(XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '' }));
  }
  throw new Error('Please upload a .csv or .xlsx costing file.');
}

const pct = (v: number | null) => (v === null ? '' : (v * 100).toFixed(1));
const money = (v: number | null) => (v === null ? '' : v.toFixed(2));

/** CSV of the costing list. It can be filled in and imported back. */
export function costingToCsv(rows: CostingRow[]): string {
  return Papa.unparse({
    fields: [
      'Item',
      'Category',
      'Type',
      'Qty Sold',
      'Avg Selling Price (RM)',
      'Unit Cost (RM)',
      'Unit Profit (RM)',
      'Total Sales (RM)',
      'Total Cost (RM)',
      'Gross Profit (RM)',
      'Cost %',
      'Margin %',
    ],
    data: rows.map((r) => [
      r.product,
      r.category,
      r.foodBev,
      r.qty,
      money(r.avgPrice),
      money(r.unitCost),
      money(r.unitProfit),
      money(r.sales),
      money(r.totalCost),
      money(r.grossProfit),
      pct(r.costPct),
      pct(r.marginPct),
    ]),
  });
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

export function loadItemCosts(): ItemCosts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const out: ItemCosts = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveItemCosts(costs: ItemCosts): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(costs));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadTargetCostPct(): number {
  try {
    const n = Number(localStorage.getItem(TARGET_KEY));
    return Number.isFinite(n) && n > 0 && n < 100 ? n : DEFAULT_TARGET_COST_PCT;
  } catch {
    return DEFAULT_TARGET_COST_PCT;
  }
}

export function saveTargetCostPct(value: number): void {
  try {
    localStorage.setItem(TARGET_KEY, String(value));
  } catch {
    // Ignore storage errors
  }
}

export function clearItemCosts(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TARGET_KEY);
  } catch {
    // Ignore storage errors
  }
}
