import type { FilterState, Outlet, ParsedDataset, PosOrderLine } from '../types/pos';
import { BAR_OUTLETS, MANGGA_OUTLETS, normalizeItemName } from './menus';

export interface ComplimentaryRow {
  name: string;
  /** POS item names counted for this row */
  posNames: string[];
  qty: number;
  mangga: number;
  bar: number;
  /** Receipts that had this item for free */
  receipts: number;
  /** Units given free in each hour of the day */
  hourly: number[];
  /** Average price paid for the item when it was sold, in the same period; null if never sold */
  avgPaidPrice: number | null;
}

export interface ComplimentaryResult {
  /** Drinks from the complimentary menu, in menu order */
  menuRows: ComplimentaryRow[];
  /** Other items that were keyed in at RM 0 */
  otherRows: ComplimentaryRow[];
  menuQty: number;
  otherQty: number;
  /** Receipts with at least one complimentary-menu drink */
  menuReceipts: number;
  /** Complimentary-menu drinks given per day */
  daily: { dateKey: string; qty: number; mangga: number; bar: number }[];
  hourly: number[];
  /** Value of the complimentary-menu drinks at their average paid price */
  estimatedValue: number;
  /** Complimentary-menu drinks with no paid sale to price them by */
  unpricedQty: number;
  hasHourly: boolean;
}

/** A line keyed in with a quantity but no charge (not a refund). */
export function isComplimentaryLine(line: PosOrderLine): boolean {
  return !line.isRefund && line.qty > 0 && Math.abs(line.subtotal) < 0.005;
}

const isValid = (l: PosOrderLine) => !l.orderStatus || l.orderStatus === 'valid';

/**
 * Items given free (RM 0 lines) at the chosen outlets and dates. Drinks on the
 * complimentary menu are listed first; anything else keyed in at RM 0 is
 * listed separately.
 */
export function computeComplimentary(
  dataset: ParsedDataset,
  filters: Pick<FilterState, 'dateFrom' | 'dateTo'>,
  outlets: Outlet[],
  menuEntries: { name: string; names: string[] }[],
  /** Outlets that hand out the complimentary menu; empty = every outlet */
  menuOutlets: Outlet[] = []
): ComplimentaryResult {
  const byKey = new Map<string, ComplimentaryRow>();
  const menuRows: ComplimentaryRow[] = [];
  const other = new Map<string, ComplimentaryRow>();
  const newRow = (name: string): ComplimentaryRow => ({
    name,
    posNames: [],
    qty: 0,
    mangga: 0,
    bar: 0,
    receipts: 0,
    hourly: Array(24).fill(0),
    avgPaidPrice: null,
  });
  for (const e of menuEntries) {
    const row = newRow(e.name);
    menuRows.push(row);
    for (const n of e.names) {
      const k = normalizeItemName(n);
      if (k && !byKey.has(k)) byKey.set(k, row);
    }
  }

  const receiptSets = new Map<ComplimentaryRow, Set<string>>();
  const menuReceipts = new Set<string>();
  const paid = new Map<string, { qty: number; sales: number }>();
  const dailyMap = new Map<string, { dateKey: string; qty: number; mangga: number; bar: number }>();
  const hourly = Array(24).fill(0);
  let hasHourly = false;

  for (const line of dataset.lines) {
    if (!isValid(line) || !outlets.includes(line.outlet)) continue;
    if (filters.dateFrom && line.dateKey && line.dateKey < filters.dateFrom) continue;
    if (filters.dateTo && line.dateKey && line.dateKey > filters.dateTo) continue;
    const key = normalizeItemName(line.product);

    if (!isComplimentaryLine(line)) {
      if (line.qty > 0 && line.subtotal > 0 && !line.isRefund) {
        const p = paid.get(key) ?? { qty: 0, sales: 0 };
        p.qty += line.qty;
        p.sales += line.subtotal;
        paid.set(key, p);
      }
      continue;
    }

    const menuHere = menuOutlets.length === 0 || menuOutlets.includes(line.outlet);
    let row = menuHere ? byKey.get(key) : undefined;
    const onMenu = Boolean(row);
    if (!row) {
      row = other.get(key);
      if (!row) {
        row = newRow(line.product);
        other.set(key, row);
      }
    }
    row.qty += line.qty;
    if (MANGGA_OUTLETS.includes(line.outlet)) row.mangga += line.qty;
    if (BAR_OUTLETS.includes(line.outlet)) row.bar += line.qty;
    if (!row.posNames.includes(line.product)) row.posNames.push(line.product);
    const set = receiptSets.get(row) ?? new Set<string>();
    set.add(line.orderRef);
    receiptSets.set(row, set);
    if (line.hour !== null && line.hour >= 0 && line.hour < 24) {
      hasHourly = true;
      row.hourly[line.hour] += line.qty;
      if (onMenu) hourly[line.hour] += line.qty;
    }
    if (onMenu) {
      menuReceipts.add(line.orderRef);
      if (line.dateKey) {
        const d = dailyMap.get(line.dateKey) ?? { dateKey: line.dateKey, qty: 0, mangga: 0, bar: 0 };
        d.qty += line.qty;
        if (MANGGA_OUTLETS.includes(line.outlet)) d.mangga += line.qty;
        if (BAR_OUTLETS.includes(line.outlet)) d.bar += line.qty;
        dailyMap.set(line.dateKey, d);
      }
    }
  }

  const keyedPrice = (row: ComplimentaryRow) => {
    let qty = 0;
    let sales = 0;
    for (const n of row.posNames.length ? row.posNames : [row.name]) {
      const p = paid.get(normalizeItemName(n));
      if (p) {
        qty += p.qty;
        sales += p.sales;
      }
    }
    // Menu drinks may also be sold under their other names
    if (qty === 0) {
      for (const [k, r] of byKey) {
        if (r !== row) continue;
        const p = paid.get(k);
        if (p) {
          qty += p.qty;
          sales += p.sales;
        }
      }
    }
    return qty > 0 ? sales / qty : null;
  };

  const otherRows = Array.from(other.values());
  let estimatedValue = 0;
  let unpricedQty = 0;
  for (const row of [...menuRows, ...otherRows]) {
    row.receipts = receiptSets.get(row)?.size ?? 0;
    row.posNames.sort();
    row.avgPaidPrice = keyedPrice(row);
  }
  for (const row of menuRows) {
    if (row.avgPaidPrice === null) unpricedQty += row.qty;
    else estimatedValue += row.qty * row.avgPaidPrice;
  }

  return {
    menuRows,
    otherRows: otherRows.sort((a, b) => b.qty - a.qty || a.name.localeCompare(b.name)),
    menuQty: menuRows.reduce((acc, r) => acc + r.qty, 0),
    otherQty: otherRows.reduce((acc, r) => acc + r.qty, 0),
    menuReceipts: menuReceipts.size,
    daily: Array.from(dailyMap.values()).sort((a, b) => a.dateKey.localeCompare(b.dateKey)),
    hourly,
    estimatedValue,
    unpricedQty,
    hasHourly,
  };
}
