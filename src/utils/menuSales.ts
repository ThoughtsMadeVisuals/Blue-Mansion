import type { FilterState, Outlet, ParsedDataset } from '../types/pos';
import { type TimeSlotId, inTimeSlot, menuItemNames, normalizeItemName } from './menus';

export interface MenuHourPoint {
  hour: number;
  label: string;
  qty: number;
  sales: number;
}

export interface MenuItemSales {
  name: string;
  qty: number;
  sales: number;
  /** POS item names counted for this menu item */
  posNames: string[];
  hourly: MenuHourPoint[];
  /** Hour with the most units sold, or null if nothing has a time */
  peakHour: MenuHourPoint | null;
}

/**
 * A menu item: "Name | alias | alias", optionally with the outlets that sell
 * it. Sales of an item at any other outlet are left out entirely.
 */
export type MenuItemInput = string | { names: string; outlets: Outlet[] };

export interface MenuSalesResult {
  /** One row per menu item (or per POS item when the menu list is empty) */
  items: MenuItemSales[];
  /** POS items sold at the menu's outlets that match no menu item */
  offMenu: MenuItemSales[];
  totalQty: number;
  totalSales: number;
  hasHourly: boolean;
}

const hourLabel = (h: number) => `${String(h).padStart(2, '0')}:00`;

function emptyRow(name: string): MenuItemSales {
  return {
    name,
    qty: 0,
    sales: 0,
    posNames: [],
    hourly: Array.from({ length: 24 }, (_, hour) => ({ hour, label: hourLabel(hour), qty: 0, sales: 0 })),
    peakHour: null,
  };
}

function finish(rows: MenuItemSales[]): MenuItemSales[] {
  for (const r of rows) {
    let peak: MenuHourPoint | null = null;
    for (const h of r.hourly) if (h.qty > 0 && (!peak || h.qty > peak.qty)) peak = h;
    r.peakHour = peak;
    r.posNames.sort();
  }
  return rows.sort((a, b) => b.qty - a.qty || b.sales - a.sales || a.name.localeCompare(b.name));
}

/**
 * Units sold per menu item, with an hour-by-hour split. Only valid orders at
 * the menu's outlets within the selected dates are counted; refunds reduce
 * the counts.
 */
export function computeMenuSales(
  dataset: ParsedDataset,
  filters: Pick<FilterState, 'dateFrom' | 'dateTo'>,
  outlets: Outlet[],
  menuItems: MenuItemInput[],
  timeSlot: TimeSlotId = 'all'
): MenuSalesResult {
  // Every name of a menu entry points at the same row; the first entry wins a shared name
  const menuRows = new Map<string, MenuItemSales>();
  const rows: MenuItemSales[] = [];
  const allowed = new Map<MenuItemSales, Outlet[]>();
  for (const item of menuItems) {
    const entry = typeof item === 'string' ? item : item.names;
    const names = menuItemNames(entry);
    if (names.length === 0) continue;
    const row = emptyRow(names[0]);
    let added = false;
    for (const n of names) {
      const key = normalizeItemName(n);
      if (key && !menuRows.has(key)) {
        menuRows.set(key, row);
        added = true;
      }
    }
    if (added) {
      rows.push(row);
      if (typeof item !== 'string') allowed.set(row, item.outlets);
    }
  }
  const listAll = rows.length === 0;
  const offMenu = new Map<string, MenuItemSales>();

  let totalQty = 0;
  let totalSales = 0;
  let hasHourly = false;

  for (const line of dataset.lines) {
    if (line.orderStatus && line.orderStatus !== 'valid') continue;
    if (!outlets.includes(line.outlet)) continue;
    if (filters.dateFrom && line.dateKey && line.dateKey < filters.dateFrom) continue;
    if (filters.dateTo && line.dateKey && line.dateKey > filters.dateTo) continue;
    if (!inTimeSlot(line.hour, timeSlot)) continue;

    const key = normalizeItemName(line.product);
    let row = menuRows.get(key);
    // An item from a menu this outlet does not sell: not counted here at all
    if (row && allowed.has(row) && !allowed.get(row)!.includes(line.outlet)) continue;
    if (!row) {
      const target = listAll ? menuRows : offMenu;
      row = target.get(key);
      if (!row) {
        row = emptyRow(line.product);
        target.set(key, row);
        if (listAll) rows.push(row);
      }
    }
    const onMenu = listAll || menuRows.get(key) === row;

    row.qty += line.qty;
    row.sales += line.subtotal;
    if (!row.posNames.includes(line.product)) row.posNames.push(line.product);
    if (line.hour !== null && line.hour >= 0 && line.hour < 24) {
      hasHourly = true;
      row.hourly[line.hour].qty += line.qty;
      row.hourly[line.hour].sales += line.subtotal;
    }
    if (onMenu) {
      totalQty += line.qty;
      totalSales += line.subtotal;
    }
  }

  return {
    items: finish(rows),
    offMenu: finish(Array.from(offMenu.values())).filter((r) => r.qty !== 0 || r.sales !== 0),
    totalQty,
    totalSales,
    hasHourly,
  };
}
