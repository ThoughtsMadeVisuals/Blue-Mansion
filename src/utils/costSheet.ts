import { MENU_LINES, menuItemNames, normalizeItemName } from './menus';

/**
 * A stock / inventory cost list (e.g. the monthly inventory report): what one
 * stock unit costs to buy — a bottle of beer, a bottle of wine, a litre of milk.
 * Costs per item sold are worked out from it when matching POS items.
 */
export interface CostSheetItem {
  name: string;
  /** Heading the item was listed under, e.g. "Beer" or "House Wines" */
  category: string;
  cost: number;
}

export interface CostSheet {
  fileName: string;
  importedAt: string;
  items: CostSheetItem[];
}

/**
 * How a stock unit relates to what is sold:
 *   unit       — sold as it is (a bottle of beer, a cake)
 *   wine       — a bottle, sold by the glass or the bottle
 *   spirit     — a bottle, sold by the shot or the bottle
 *   ingredient — raw material used in recipes; never matched to an item
 */
export type StockKind = 'unit' | 'wine' | 'spirit' | 'ingredient';

export interface ServingSettings {
  glassesPerBottle: number;
  shotsPerBottle: number;
}

export const DEFAULT_SERVINGS: ServingSettings = { glassesPerBottle: 5, shotsPerBottle: 23 };

export function stockKind(category: string): StockKind {
  const c = category.toLowerCase();
  if (/ingredient|fruit|vegetable|garnish|syrup|puree|dry goods|raw|consumable|dairy|herb|spice/.test(c)) {
    return 'ingredient';
  }
  if (/wine|champagne|prosecco|sake/.test(c)) return 'wine';
  if (/liquor|liqueur|spirit|whisk|gin\b|vodka|rum\b|tequila|cognac|brandy|malt/.test(c)) return 'spirit';
  return 'unit';
}

// ---------------------------------------------------------------------------
// Matching stock names to POS / menu names
// ---------------------------------------------------------------------------

const FILLER = new Set([
  'the', 'of', 'and', 'de', 'di', 'du', 'bottle', 'btl', 'glass', 'gls', 'can', 'pcs', 'piece',
]);
/** Short forms used in stock lists */
const SYNONYMS: Record<string, string> = { sav: 'sauvignon', cab: 'cabernet', chard: 'chardonnay' };

/** Meaningful words of a name: no POS codes like "(M)", sizes or filler words. */
export function nameTokens(name: string): Set<string> {
  const words = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(\s*(\[[^\]]*\]|\([^)]*\)))+/, '')
    .replace(/&/g, ' and ')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !FILLER.has(w) && !/^\d+(ml|l|g|kg|cl)$/.test(w))
    .map((w) => SYNONYMS[w] ?? w);
  return new Set(words);
}

const isSubset = (a: Set<string>, b: Set<string>) => [...a].every((w) => b.has(w));

/** Every name the menu knows an item by, keyed by each of those names. */
export function buildAliasIndex(menuLines: string[] = MENU_LINES): Map<string, string[]> {
  const index = new Map<string, string[]>();
  for (const raw of menuLines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const names = menuItemNames(line.replace(/^(?:[-•*]|\d+[.)])\s+/, ''));
    for (const n of names) {
      const key = normalizeItemName(n);
      if (!key) continue;
      index.set(key, Array.from(new Set([...(index.get(key) ?? []), ...names])));
    }
  }
  return index;
}

/**
 * Find the stock item for a POS name. Exact (loose) name first, also via the
 * menu's other names for the item; then a stock item whose name contains all
 * the words of the POS name (at least two words, at least half of the stock
 * name, and only one such item).
 * Raw ingredients are never matched.
 */
export function matchStockItem(
  posName: string,
  sheet: CostSheet,
  aliases: Map<string, string[]>
): CostSheetItem | null {
  const sellable = sheet.items.filter((i) => stockKind(i.category) !== 'ingredient');
  // Also try the name without serving words, so "Jameson Double" finds "Jameson"
  const bare = posName.replace(/\b(shot|single|double|dbl|pour|glass|gls|bottle|btl)\b/gi, ' ').replace(/\(\s*\)/g, ' ').trim();
  const names = Array.from(
    new Set(
      [posName, bare].flatMap((n) => (n ? [n, ...(aliases.get(normalizeItemName(n)) ?? [])] : []))
    )
  );

  const byKey = new Map<string, CostSheetItem>();
  for (const item of sellable) {
    const key = normalizeItemName(item.name);
    if (key && !byKey.has(key)) byKey.set(key, item);
  }
  for (const n of names) {
    const hit = byKey.get(normalizeItemName(n));
    if (hit) return hit;
  }

  const sheetTokens = sellable.map((item) => ({ item, tokens: nameTokens(item.name) }));
  for (const n of names) {
    const want = nameTokens(n);
    if (want.size < 2) continue;
    // Every word of the POS name is in the stock name, and they make up at least half of it
    const hits = sheetTokens.filter((s) => isSubset(want, s.tokens) && want.size * 2 >= s.tokens.size);
    if (hits.length === 0) continue;
    // Prefer the closest name; give up if two are equally close
    hits.sort((a, b) => a.tokens.size - b.tokens.size);
    if (hits.length === 1 || hits[0].tokens.size < hits[1].tokens.size) return hits[0].item;
  }
  return null;
}

export interface StockCost {
  cost: number;
  stockName: string;
  /** How the cost was worked out, e.g. "RM 52.00 bottle ÷ 5 glasses" */
  note: string;
}

const SERVING_WORDS = /\b(glass|gls|shot|pour|single|double|dbl)\b/i;
const BOTTLE_WORDS = /\b(bottle|btl|bucket)\b/i;

/**
 * Cost of one item sold, from its stock item. Wine and spirits are bottles:
 * an item counts as a glass/shot when its name says so, or when it sells for
 * less than the bottle costs (no bottle is sold below cost).
 */
export function stockCostPerItem(
  posName: string,
  avgPrice: number,
  item: CostSheetItem,
  servings: ServingSettings
): StockCost {
  const kind = stockKind(item.category);
  const base = { stockName: item.name };
  const rm = `RM ${item.cost.toFixed(2)}`;
  if (kind === 'wine' || kind === 'spirit') {
    const perBottle = kind === 'wine' ? servings.glassesPerBottle : servings.shotsPerBottle;
    const unit = kind === 'wine' ? 'glass' : 'shot';
    const byServing =
      SERVING_WORDS.test(posName) ||
      (!BOTTLE_WORDS.test(posName) && avgPrice > 0 && avgPrice < item.cost);
    if (byServing && perBottle > 0) {
      const portions = /\b(double|dbl)\b/i.test(posName) ? 2 : 1;
      return {
        ...base,
        cost: (item.cost / perBottle) * portions,
        note: `${rm} bottle ÷ ${perBottle} ${unit === 'glass' ? 'glasses' : 'shots'}${portions === 2 ? ' × 2' : ''}`,
      };
    }
    return { ...base, cost: item.cost, note: `${rm} per bottle` };
  }
  return { ...base, cost: item.cost, note: `${rm} per unit` };
}

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------

const SHEET_KEY = 'bluemansion_pos_cost_sheet_v1';
const SERVINGS_KEY = 'bluemansion_pos_servings_v1';

const REMOVED = 'removed';

/**
 * The saved stock list. With none saved, the built-in one (if given) is used;
 * once the user removes the list, none is used until they import one.
 */
export function loadCostSheet(builtIn: CostSheet | null = null): CostSheet | null {
  try {
    const raw = localStorage.getItem(SHEET_KEY);
    if (!raw) return builtIn;
    const parsed = JSON.parse(raw) as Partial<CostSheet> | string;
    if (parsed === REMOVED || typeof parsed !== 'object' || !Array.isArray(parsed.items)) {
      return parsed === REMOVED ? null : builtIn;
    }
    const items = parsed.items.filter(
      (i): i is CostSheetItem =>
        !!i && typeof i.name === 'string' && typeof i.cost === 'number' && Number.isFinite(i.cost)
    );
    return {
      fileName: String(parsed.fileName ?? 'Cost list'),
      importedAt: String(parsed.importedAt ?? ''),
      items: items.map((i) => ({ ...i, category: String(i.category ?? '') })),
    };
  } catch {
    return builtIn;
  }
}

/** Save an imported stock list, or null to use no stock list (not even the built-in one). */
export function saveCostSheet(sheet: CostSheet | null): void {
  try {
    localStorage.setItem(SHEET_KEY, JSON.stringify(sheet ?? REMOVED));
  } catch {
    // Ignore storage errors
  }
}

export function loadServings(): ServingSettings {
  try {
    const parsed = JSON.parse(localStorage.getItem(SERVINGS_KEY) ?? 'null') as Partial<ServingSettings> | null;
    const ok = (n: unknown, d: number) => (typeof n === 'number' && n > 0 && n < 1000 ? n : d);
    return {
      glassesPerBottle: ok(parsed?.glassesPerBottle, DEFAULT_SERVINGS.glassesPerBottle),
      shotsPerBottle: ok(parsed?.shotsPerBottle, DEFAULT_SERVINGS.shotsPerBottle),
    };
  } catch {
    return DEFAULT_SERVINGS;
  }
}

export function saveServings(value: ServingSettings): void {
  try {
    localStorage.setItem(SERVINGS_KEY, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export function clearCostSheet(): void {
  try {
    localStorage.removeItem(SHEET_KEY);
    localStorage.removeItem(SERVINGS_KEY);
  } catch {
    // Ignore storage errors
  }
}
