import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import type { FoodBevType } from '../types/pos';
import type { ItemAggRow } from './aggregator';
import {
  type CostSheet,
  type CostSheetItem,
  type ServingSettings,
  buildAliasIndex,
  matchStockItem,
  stockCostPerItem,
  stockKind,
} from './costSheet';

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
  /** Where the unit cost came from: typed in, or the imported stock list */
  costSource: CostSource | null;
  /** How a stock-list cost was worked out */
  costNote?: string;
}

export type CostSource = 'manual' | 'stock' | 'mixed';

export interface ResolvedCost {
  cost: number;
  source: 'manual' | 'stock';
  note?: string;
}

/** Cost of one item sold, by POS name and its average selling price. */
export type CostResolver = (posName: string, avgPrice: number) => ResolvedCost | null;

/**
 * Typed-in costs win; otherwise the cost comes from the imported stock list
 * (matched by name, wine and spirits split into glasses / shots).
 */
export function makeCostResolver(
  overrides: ItemCosts,
  sheet: CostSheet | null,
  servings: ServingSettings,
  menuLines?: string[]
): CostResolver {
  const aliases = sheet ? buildAliasIndex(menuLines) : new Map<string, string[]>();
  const matches = new Map<string, CostSheetItem | null>();
  return (posName, avgPrice) => {
    const manual = lookupCost(posName, overrides);
    if (manual !== null) return { cost: manual, source: 'manual' };
    if (!sheet) return null;
    let item = matches.get(posName);
    if (item === undefined) {
      item = matchStockItem(posName, sheet, aliases);
      matches.set(posName, item);
    }
    if (!item) return null;
    const sc = stockCostPerItem(posName, avgPrice, item, servings);
    return { cost: sc.cost, source: 'stock', note: `Stock list: ${sc.stockName} · ${sc.note}` };
  };
}

/** A resolver that only knows typed-in costs. */
export const manualResolver = (costs: ItemCosts): CostResolver => (name) => {
  const c = lookupCost(name, costs);
  return c === null ? null : { cost: c, source: 'manual' };
};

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
export function buildCostingRows(items: ItemAggRow[], resolve: CostResolver): CostingRow[] {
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

  return Array.from(merged.values()).map(({ row, qty, sales }) => {
    const resolved = resolve(row.product, qty !== 0 ? sales / qty : 0);
    return {
      product: row.product,
      category: row.category,
      foodBev: row.foodBev,
      ...costFigures(qty, sales, resolved?.cost ?? null),
      costSource: resolved?.source ?? null,
      costNote: resolved?.note,
    };
  });
}

export type CostFigures = Omit<CostingRow, 'product' | 'category' | 'foodBev' | 'costSource' | 'costNote'>;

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

/**
 * Cost figures for a menu item. Each POS name it sold under is costed on its
 * own (a glass and a bottle of the same wine cost different amounts) and the
 * unit cost shown is the blend. If any of them has no cost, neither has the item.
 */
export function menuCostFigures(
  item: { name: string; qty: number; sales: number; byPos?: Record<string, { qty: number; sales: number }> },
  resolve: CostResolver
): CostFigures & { costSource: CostSource | null; costNote?: string } {
  const parts = Object.entries(item.byPos ?? {}).filter(([, v]) => v.qty !== 0);
  if (parts.length === 0) {
    const r = resolve(item.name, 0);
    return { ...costFigures(item.qty, item.sales, r?.cost ?? null), costSource: r?.source ?? null, costNote: r?.note };
  }
  let total = 0;
  const sources = new Set<'manual' | 'stock'>();
  const notes: string[] = [];
  for (const [name, v] of parts) {
    const r = resolve(name, v.sales / v.qty);
    if (!r) return { ...costFigures(item.qty, item.sales, null), costSource: null };
    total += r.cost * v.qty;
    sources.add(r.source);
    if (r.note) notes.push(parts.length > 1 ? `${name}: ${r.note}` : r.note);
  }
  const unitCost = item.qty !== 0 ? total / item.qty : 0;
  return {
    ...costFigures(item.qty, item.sales, unitCost),
    costSource: sources.size > 1 ? 'mixed' : [...sources][0],
    costNote: notes.length > 0 ? notes.join('\n') : undefined,
  };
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

const ITEM_HEADERS = ['item', 'item name', 'name', 'product name', 'product', 'menu item', 'display name', 'description'];
const CATEGORY_HEADERS = ['category', 'product category', 'pos category', 'group', 'product', 'type'];
const COST_HEADERS = [
  'unit cost',
  'unit cost (rm)',
  'cost per unit',
  'cost price',
  'cost price (rm)',
  'cost (rm)',
  'food cost',
  'purchase price',
  'standard price',
  'cost',
];

const norm = (h: unknown) => String(h ?? '').trim().toLowerCase().replace(/[\s_]+/g, ' ');

function findHeader(row: unknown[], candidates: string[], skip: number[] = []): number {
  for (const cand of candidates) {
    const i = row.findIndex((h, idx) => !skip.includes(idx) && norm(h) === cand);
    if (i >= 0) return i;
  }
  for (const cand of candidates) {
    const i = row.findIndex(
      (h, idx) => !skip.includes(idx) && norm(h).includes(cand) && !/total|value|amount/.test(norm(h))
    );
    if (i >= 0) return i;
  }
  return -1;
}

export function parseCostValue(value: unknown): number | null {
  if (typeof value === 'number') return Number.isFinite(value) && value >= 0 ? value : null;
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/rm/gi, '').replace(/,/g, '').trim();
  if (!cleaned) return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

const text = (v: unknown) => String(v ?? '').trim();

export interface CostImportResult {
  /**
   * 'overrides' — the file already has cost per item sold ("Unit Cost"), e.g.
   *               this app's own CSV; saved as typed-in costs.
   * 'sheet'     — a stock / inventory list ("Cost Price"); saved as the stock list.
   */
  kind: 'overrides' | 'sheet';
  costs: ItemCosts;
  items: CostSheetItem[];
  itemColumn: string;
  costColumn: string;
  rowsRead: number;
  skipped: number;
}

/**
 * Read item names and costs from a sheet given as rows of cells. The header
 * row may sit below a title; heading rows with no cost (e.g. "Beer") set the
 * category of the items under them.
 */
export function costsFromTable(table: unknown[][]): CostImportResult {
  let headerIdx = -1;
  let costCol = -1;
  for (let i = 0; i < Math.min(table.length, 30); i++) {
    const row = table[i] ?? [];
    const c = findHeader(row, COST_HEADERS);
    if (c >= 0 && findHeader(row, ITEM_HEADERS, [c]) >= 0) {
      headerIdx = i;
      costCol = c;
      break;
    }
  }
  if (headerIdx < 0) {
    const first = (table[0] ?? []).map(text).filter(Boolean);
    throw new Error(
      `Could not find an item column and a cost column. Use headers like "Item" and "Unit Cost" (or "Cost Price"). Found: ${first.slice(0, 8).join(', ') || 'no headers'}`
    );
  }
  const header = table[headerIdx];
  const body = table.slice(headerIdx + 1);

  // Of the columns that could hold the item name, take the one filled on most costed rows
  const candidates = header
    .map((h, i) => ({ i, h: norm(h) }))
    .filter(({ i, h }) => i !== costCol && ITEM_HEADERS.some((c) => h === c || h.includes(c)));
  let itemCol = candidates[0].i;
  let best = -1;
  for (const { i } of candidates) {
    const filled = body.filter((r) => text(r[i]) && parseCostValue(r[costCol]) !== null).length;
    if (filled > best) {
      best = filled;
      itemCol = i;
    }
  }
  const catCol = findHeader(header, CATEGORY_HEADERS, [itemCol, costCol]);

  const kind: CostImportResult['kind'] = /unit cost|cost per unit/.test(norm(header[costCol])) ? 'overrides' : 'sheet';
  const costs: ItemCosts = {};
  const items: CostSheetItem[] = [];
  let heading = '';
  let skipped = 0;
  let rowsRead = 0;
  for (const row of body) {
    const name = text(row[itemCol]);
    const cost = parseCostValue(row[costCol]);
    const cat = catCol >= 0 ? text(row[catCol]) : '';
    if (!name && cost === null) {
      // Heading row such as "Beer": the first filled cell names the group
      const label = cat || text((row ?? []).find((v) => text(v)));
      if (label) heading = label;
      continue;
    }
    rowsRead += 1;
    if (!name || cost === null) {
      skipped += 1;
      continue;
    }
    costs[name] = cost;
    items.push({ name, category: cat || heading, cost });
  }
  return {
    kind,
    costs,
    items,
    itemColumn: text(header[itemCol]),
    costColumn: text(header[costCol]),
    rowsRead,
    skipped,
  };
}

/** Same as costsFromTable, for rows already keyed by header. */
export function costsFromRows(rows: Record<string, unknown>[]): CostImportResult {
  const headers = rows.length > 0 ? Object.keys(rows[0]) : [];
  return costsFromTable([headers, ...rows.map((r) => headers.map((h) => r[h]))]);
}

export async function parseCostFile(file: File): Promise<CostImportResult> {
  const ext = file.name.split('.').pop()?.toLowerCase();
  if (ext === 'csv') {
    const parsed = Papa.parse<unknown[]>(await file.text(), { skipEmptyLines: true });
    return costsFromTable(parsed.data);
  }
  if (ext === 'xlsx' || ext === 'xls') {
    const workbook = XLSX.read(await file.arrayBuffer(), { type: 'array' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    return costsFromTable(XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, defval: '' }));
  }
  throw new Error('Please upload a .csv or .xlsx costing file.');
}

/** How many stock items are raw ingredients, which are not matched to items. */
export const countIngredients = (items: CostSheetItem[]) =>
  items.filter((i) => stockKind(i.category) === 'ingredient').length;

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
