/**
 * Drinks SOP & costing: data types, cost maths and browser storage.
 *
 * An ingredient is bought in a pack (e.g. a 700 ml bottle for RM 120).
 * A drink recipe uses an amount of each ingredient in the same unit
 * (e.g. 45 ml), so its cost is amount × (pack price ÷ pack size).
 */

export const INGREDIENT_UNITS = ['ml', 'g', 'pc'] as const;
export type IngredientUnit = (typeof INGREDIENT_UNITS)[number];

export const UNIT_LABEL: Record<IngredientUnit, string> = {
  ml: 'ml',
  g: 'g',
  pc: 'piece',
};

export interface Ingredient {
  id: string;
  name: string;
  unit: IngredientUnit;
  /** Amount in one pack, in `unit` (e.g. 700 for a 700 ml bottle) */
  packSize: number;
  /** Price paid for one pack, RM */
  packPrice: number;
  supplier?: string;
}

export interface RecipeLine {
  ingredientId: string;
  /** Amount used in one drink, in the ingredient's unit */
  quantity: number;
}

export interface Drink {
  id: string;
  name: string;
  category: string;
  glassware: string;
  garnish: string;
  /** Menu selling price, RM (before SST and service charge) */
  sellingPrice: number;
  lines: RecipeLine[];
  /** Preparation steps, in order */
  steps: string[];
  notes: string;
}

export interface DrinkBook {
  ingredients: Ingredient[];
  drinks: Drink[];
  /** Cost % the outlet aims to stay under (0–1); drinks above it are flagged */
  targetCostPct: number;
}

export const DEFAULT_TARGET_COST_PCT = 0.3;

export interface CostedLine {
  ingredientId: string;
  name: string;
  quantity: number;
  unit: IngredientUnit | '';
  costPerUnit: number;
  cost: number;
  missing: boolean;
}

export interface DrinkCosting {
  lines: CostedLine[];
  totalCost: number;
  sellingPrice: number;
  grossProfit: number;
  /** Cost as a share of selling price (0–1), or null without a price */
  costPct: number | null;
  /** Lines whose ingredient no longer exists */
  missingCount: number;
}

export function costPerUnit(ing: Pick<Ingredient, 'packSize' | 'packPrice'>): number {
  if (!(ing.packSize > 0) || !(ing.packPrice >= 0)) return 0;
  return ing.packPrice / ing.packSize;
}

export function costDrink(drink: Drink, ingredients: Ingredient[]): DrinkCosting {
  const byId = new Map(ingredients.map((i) => [i.id, i]));
  const lines: CostedLine[] = drink.lines.map((line) => {
    const ing = byId.get(line.ingredientId);
    const qty = Number.isFinite(line.quantity) ? line.quantity : 0;
    if (!ing) {
      return {
        ingredientId: line.ingredientId,
        name: 'Missing ingredient',
        quantity: qty,
        unit: '',
        costPerUnit: 0,
        cost: 0,
        missing: true,
      };
    }
    const cpu = costPerUnit(ing);
    return {
      ingredientId: ing.id,
      name: ing.name,
      quantity: qty,
      unit: ing.unit,
      costPerUnit: cpu,
      cost: qty * cpu,
      missing: false,
    };
  });
  const totalCost = lines.reduce((s, l) => s + l.cost, 0);
  const sellingPrice = drink.sellingPrice > 0 ? drink.sellingPrice : 0;
  return {
    lines,
    totalCost,
    sellingPrice,
    grossProfit: sellingPrice - totalCost,
    costPct: sellingPrice > 0 ? totalCost / sellingPrice : null,
    missingCount: lines.filter((l) => l.missing).length,
  };
}

/** Number of drinks that use an ingredient */
export function drinksUsing(ingredientId: string, drinks: Drink[]): Drink[] {
  return drinks.filter((d) => d.lines.some((l) => l.ingredientId === ingredientId));
}

export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function emptyDrink(): Drink {
  return {
    id: newId('drk'),
    name: '',
    category: '',
    glassware: '',
    garnish: '',
    sellingPrice: 0,
    lines: [],
    steps: [],
    notes: '',
  };
}

/** Accepts data from storage or a backup file, dropping anything malformed. */
export function sanitizeBook(raw: unknown): DrinkBook {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v : '');
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : Number(v) || 0);

  const ingredients: Ingredient[] = (Array.isArray(obj.ingredients) ? obj.ingredients : [])
    .filter((i): i is Record<string, unknown> => !!i && typeof i === 'object')
    .map((i) => ({
      id: str(i.id) || newId('ing'),
      name: str(i.name).trim(),
      unit: (INGREDIENT_UNITS as readonly string[]).includes(str(i.unit))
        ? (str(i.unit) as IngredientUnit)
        : 'ml',
      packSize: num(i.packSize),
      packPrice: num(i.packPrice),
      supplier: str(i.supplier) || undefined,
    }))
    .filter((i) => i.name);

  const drinks: Drink[] = (Array.isArray(obj.drinks) ? obj.drinks : [])
    .filter((d): d is Record<string, unknown> => !!d && typeof d === 'object')
    .map((d) => ({
      id: str(d.id) || newId('drk'),
      name: str(d.name).trim(),
      category: str(d.category),
      glassware: str(d.glassware),
      garnish: str(d.garnish),
      sellingPrice: num(d.sellingPrice),
      lines: (Array.isArray(d.lines) ? d.lines : [])
        .filter((l): l is Record<string, unknown> => !!l && typeof l === 'object')
        .map((l) => ({ ingredientId: str(l.ingredientId), quantity: num(l.quantity) }))
        .filter((l) => l.ingredientId),
      steps: (Array.isArray(d.steps) ? d.steps : []).map(str).filter((s) => s.trim()),
      notes: str(d.notes),
    }))
    .filter((d) => d.name);

  const target = num(obj.targetCostPct);
  return {
    ingredients,
    drinks,
    targetCostPct: target > 0 && target < 1 ? target : DEFAULT_TARGET_COST_PCT,
  };
}

export function emptyBook(): DrinkBook {
  return { ingredients: [], drinks: [], targetCostPct: DEFAULT_TARGET_COST_PCT };
}

const STORAGE_KEY = 'bluemansion_drink_book_v1';

export function loadDrinkBook(): DrinkBook {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? sanitizeBook(JSON.parse(raw)) : emptyBook();
  } catch {
    return emptyBook();
  }
}

export function saveDrinkBook(book: DrinkBook): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(book));
    return true;
  } catch {
    return false;
  }
}

export function clearDrinkBook(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function formatQty(qty: number, unit: IngredientUnit | ''): string {
  const n = Number.isInteger(qty) ? String(qty) : qty.toFixed(2).replace(/\.?0+$/, '');
  if (!unit) return n;
  if (unit === 'pc') return `${n} ${qty === 1 ? 'pc' : 'pcs'}`;
  return `${n} ${unit}`;
}

export function formatPct(p: number | null): string {
  return p == null ? '—' : `${(p * 100).toFixed(1)}%`;
}

/** Cost per unit with enough decimals to be useful (e.g. RM 0.1714/ml) */
export function formatUnitCost(value: number, unit: IngredientUnit | ''): string {
  const digits = value >= 1 ? 2 : 4;
  return `RM ${value.toFixed(digits)}${unit ? `/${unit}` : ''}`;
}
