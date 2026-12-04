import type { Outlet } from '../types/pos';

export type MenuId = 'mangga' | 'bar';

export interface MenuDefinition {
  id: MenuId;
  name: string;
  /** POS outlets whose sales count toward this menu */
  outlets: Outlet[];
  /**
   * Menu items as printed on the menu. Leave empty to list every item the POS
   * sold at the outlets above. Names are matched to POS item names ignoring
   * case, spaces and punctuation.
   */
  items: string[];
}

export const MENUS: MenuDefinition[] = [
  {
    id: 'mangga',
    name: 'Mangga Menu',
    outlets: ['Mangga (Day)', 'Mangga (Dinner)', 'Mangga'],
    items: [],
  },
  {
    id: 'bar',
    name: 'Bar Menu',
    outlets: ['Indigo Bar'],
    items: [],
  },
];

const STORAGE_KEY = 'pos-report-menu-items-v1';

/** Menu item lists edited in the app, keyed by menu id. */
export function loadCustomMenuItems(): Partial<Record<MenuId, string[]>> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<Record<MenuId, string[]>>) : {};
  } catch {
    return {};
  }
}

export function saveCustomMenuItems(value: Partial<Record<MenuId, string[]>>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage full or unavailable: the list still works for this visit
  }
}

/** Turn pasted text (one item per line) into a clean, de-duplicated list. */
export function parseMenuText(text: string): string[] {
  const seen = new Set<string>();
  const items: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const name = line.replace(/^[\s\-•*\d.)]+/, '').trim();
    if (!name) continue;
    const key = normalizeItemName(name);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push(name);
  }
  return items;
}

/**
 * Key used to match a menu name to a POS item name: ignores capitals, spaces,
 * punctuation and leading POS codes such as "[J4]" or "(TBM)".
 */
export function normalizeItemName(name: string): string {
  return name
    .toLowerCase()
    .replace(/^(\s*(\[[^\]]*\]|\([^)]*\)))+/, '')
    .replace(/[^a-z0-9]+/g, '');
}
