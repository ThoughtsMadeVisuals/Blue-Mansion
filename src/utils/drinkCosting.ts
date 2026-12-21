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
  /** Share of the pack that ends up in drinks (0–1), e.g. 0.35 when a lemon gives 35% juice. Default 1. */
  yieldPct?: number;
  supplier?: string;
  notes?: string;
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
  /** This drink's own target cost % (0–1); falls back to the book's target */
  targetCostPct?: number;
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

export function usableYield(ing: Pick<Ingredient, 'yieldPct'>): number {
  const y = ing.yieldPct;
  return typeof y === 'number' && y > 0 && y <= 1 ? y : 1;
}

export function costPerUnit(ing: Pick<Ingredient, 'packSize' | 'packPrice' | 'yieldPct'>): number {
  if (!(ing.packSize > 0) || !(ing.packPrice >= 0)) return 0;
  return ing.packPrice / (ing.packSize * usableYield(ing));
}

/** The target cost % that applies to a drink */
export function targetFor(drink: Pick<Drink, 'targetCostPct'>, book: Pick<DrinkBook, 'targetCostPct'>): number {
  const t = drink.targetCostPct;
  return typeof t === 'number' && t > 0 && t < 1 ? t : book.targetCostPct;
}

export function isOverTarget(costing: DrinkCosting, target: number): boolean {
  return costing.costPct != null && costing.costPct > target;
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
      yieldPct: num(i.yieldPct) > 0 && num(i.yieldPct) < 1 ? num(i.yieldPct) : undefined,
      supplier: str(i.supplier) || undefined,
      notes: str(i.notes) || undefined,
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
      targetCostPct: num(d.targetCostPct) > 0 && num(d.targetCostPct) < 1 ? num(d.targetCostPct) : undefined,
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

/** True once anything has been saved in this browser (even an emptied list). */
export function hasSavedDrinkBook(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) != null;
  } catch {
    return false;
  }
}

export interface MergeResult {
  book: DrinkBook;
  addedDrinks: number;
  addedIngredients: number;
  skippedDrinks: string[];
}

/**
 * Adds the drinks and ingredients from `extra` that `book` does not have yet
 * (matched by name, ignoring case). Nothing already in `book` is changed.
 */
export function mergeBooks(book: DrinkBook, extra: DrinkBook): MergeResult {
  const key = (s: string) => s.trim().toLowerCase();
  const ingByName = new Map(book.ingredients.map((i) => [key(i.name), i]));
  const idMap = new Map<string, string>();
  const ingredients = [...book.ingredients];
  let addedIngredients = 0;
  for (const ing of extra.ingredients) {
    const existing = ingByName.get(key(ing.name));
    if (existing) {
      idMap.set(ing.id, existing.id);
      continue;
    }
    const id = book.ingredients.some((i) => i.id === ing.id) ? newId('ing') : ing.id;
    const added = { ...ing, id };
    ingredients.push(added);
    ingByName.set(key(ing.name), added);
    idMap.set(ing.id, id);
    addedIngredients++;
  }
  const drinkNames = new Set(book.drinks.map((d) => key(d.name)));
  const drinks = [...book.drinks];
  const skippedDrinks: string[] = [];
  for (const d of extra.drinks) {
    if (drinkNames.has(key(d.name))) {
      skippedDrinks.push(d.name);
      continue;
    }
    drinks.push({
      ...d,
      id: book.drinks.some((x) => x.id === d.id) ? newId('drk') : d.id,
      lines: d.lines.map((l) => ({ ...l, ingredientId: idMap.get(l.ingredientId) ?? l.ingredientId })),
    });
    drinkNames.add(key(d.name));
  }
  return {
    book: { ...book, ingredients, drinks },
    addedDrinks: drinks.length - book.drinks.length,
    addedIngredients,
    skippedDrinks,
  };
}

/**
 * Takes out menu drinks that were imported earlier and have since been removed,
 * matched by the ID they were imported under (drinks keyed in by hand never match).
 * Their ingredients go too, unless another drink still uses them.
 */
export function removeRetired(book: DrinkBook, drinkIds: string[], ingredientIds: string[]) {
  const retired = new Set(drinkIds);
  const drinks = book.drinks.filter((d) => !retired.has(d.id));
  const stillUsed = new Set(drinks.flatMap((d) => d.lines.map((l) => l.ingredientId)));
  const dropIng = new Set(ingredientIds.filter((id) => !stillUsed.has(id)));
  const ingredients = book.ingredients.filter((i) => !dropIng.has(i.id));
  return {
    book: { ...book, drinks, ingredients },
    removedDrinks: book.drinks.length - drinks.length,
    removedIngredients: book.ingredients.length - ingredients.length,
  };
}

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
