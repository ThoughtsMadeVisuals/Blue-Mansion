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

/**
 * A house-made mixer (prep recipe), e.g. simple syrup or mango mixer, made in a batch
 * from ingredients and other mixers. Its cost per ml is worked out from the current
 * ingredient prices, and drinks use it like an ingredient.
 */
export interface Mixer {
  id: string;
  name: string;
  unit: 'ml' | 'g';
  /** Ingredients (or other mixers) in one batch */
  lines: RecipeLine[];
  /** What one batch makes, in `unit`. 0 means the sum of the amounts in `lines`. */
  batchYield: number;
  shelfLife: string;
  /** Preparation steps, in order */
  steps: string[];
  notes: string;
}

export interface DrinkBook {
  ingredients: Ingredient[];
  /** House-made mixers; their IDs share one namespace with ingredients */
  mixers: Mixer[];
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
  /** The line is a house-made mixer */
  mixer?: boolean;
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

/** Anything a recipe line can point at: a bought ingredient or a house-made mixer */
export interface CostSource {
  id: string;
  name: string;
  unit: IngredientUnit;
  costPerUnit: number;
  kind: 'ingredient' | 'mixer';
  /** A mixer that (through other mixers) contains itself; costed as 0 */
  circular?: boolean;
}

export type CostIndex = Map<string, CostSource>;

/** Batch yield of a mixer: its own figure, or the sum of its amounts */
export function mixerYield(mixer: Pick<Mixer, 'batchYield' | 'lines'>): number {
  if (mixer.batchYield > 0) return mixer.batchYield;
  return mixer.lines.reduce((s, l) => s + (Number.isFinite(l.quantity) ? l.quantity : 0), 0);
}

/** Cost per unit of every ingredient and mixer, with mixers worked out from their recipes */
export function costIndex(ingredients: Ingredient[], mixers: Mixer[] = []): CostIndex {
  const index: CostIndex = new Map();
  for (const i of ingredients) {
    index.set(i.id, { id: i.id, name: i.name, unit: i.unit, costPerUnit: costPerUnit(i), kind: 'ingredient' });
  }
  const mixerById = new Map(mixers.filter((m) => !index.has(m.id)).map((m) => [m.id, m]));
  const visiting = new Set<string>();
  const resolve = (m: Mixer): CostSource => {
    const done = index.get(m.id);
    if (done) return done;
    visiting.add(m.id);
    let circular = false;
    let batchCost = 0;
    for (const l of m.lines) {
      const qty = Number.isFinite(l.quantity) ? l.quantity : 0;
      if (visiting.has(l.ingredientId)) {
        circular = true;
        continue;
      }
      const inner = mixerById.get(l.ingredientId);
      const src = inner ? resolve(inner) : index.get(l.ingredientId);
      if (src?.circular) circular = true;
      batchCost += qty * (src?.costPerUnit ?? 0);
    }
    visiting.delete(m.id);
    const y = mixerYield(m);
    const source: CostSource = {
      id: m.id,
      name: m.name,
      unit: m.unit,
      costPerUnit: circular || !(y > 0) ? 0 : batchCost / y,
      kind: 'mixer',
      ...(circular ? { circular } : {}),
    };
    index.set(m.id, source);
    return source;
  };
  for (const m of mixerById.values()) resolve(m);
  return index;
}

function costLines(lines: RecipeLine[], index: CostIndex): CostedLine[] {
  return lines.map((line) => {
    const src = index.get(line.ingredientId);
    const qty = Number.isFinite(line.quantity) ? line.quantity : 0;
    if (!src) {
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
    return {
      ingredientId: src.id,
      name: src.name,
      quantity: qty,
      unit: src.unit,
      costPerUnit: src.costPerUnit,
      cost: qty * src.costPerUnit,
      missing: false,
      ...(src.kind === 'mixer' ? { mixer: true } : {}),
    };
  });
}

const asIndex = (source: Ingredient[] | CostIndex, mixers: Mixer[]): CostIndex =>
  source instanceof Map ? source : costIndex(source, mixers);

export function costDrink(drink: Drink, source: Ingredient[] | CostIndex, mixers: Mixer[] = []): DrinkCosting {
  const lines = costLines(drink.lines, asIndex(source, mixers));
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

export interface MixerCosting {
  lines: CostedLine[];
  batchCost: number;
  batchYield: number;
  costPerUnit: number;
  missingCount: number;
  circular: boolean;
}

export function costMixer(mixer: Mixer, source: Ingredient[] | CostIndex, mixers: Mixer[] = []): MixerCosting {
  const index = asIndex(source, mixers);
  const lines = costLines(mixer.lines, index);
  const batchCost = lines.reduce((s, l) => s + l.cost, 0);
  const y = mixerYield(mixer);
  const circular = !!index.get(mixer.id)?.circular;
  return {
    lines,
    batchCost,
    batchYield: y,
    costPerUnit: circular || !(y > 0) ? 0 : batchCost / y,
    missingCount: lines.filter((l) => l.missing).length,
    circular,
  };
}

/** Mixers whose recipe uses an ingredient or another mixer */
export function mixersUsing(id: string, mixers: Mixer[]): Mixer[] {
  return mixers.filter((m) => m.lines.some((l) => l.ingredientId === id));
}

/**
 * Everything a set of drinks and mixers needs, following mixers down to their ingredients.
 * Returns ingredient and mixer IDs.
 */
export function usedIds(drinks: Drink[], mixers: Mixer[], allMixers: Mixer[]): Set<string> {
  const byId = new Map(allMixers.map((m) => [m.id, m]));
  const used = new Set<string>();
  const visit = (id: string) => {
    if (used.has(id)) return;
    used.add(id);
    byId.get(id)?.lines.forEach((l) => visit(l.ingredientId));
  };
  drinks.forEach((d) => d.lines.forEach((l) => visit(l.ingredientId)));
  mixers.forEach((m) => {
    used.add(m.id);
    m.lines.forEach((l) => visit(l.ingredientId));
  });
  return used;
}

/** Number of drinks that use an ingredient */
export function drinksUsing(ingredientId: string, drinks: Drink[]): Drink[] {
  return drinks.filter((d) => d.lines.some((l) => l.ingredientId === ingredientId));
}

export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function emptyMixer(): Mixer {
  return { id: newId('mix'), name: '', unit: 'ml', lines: [], batchYield: 0, shelfLife: '', steps: [], notes: '' };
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

  const ingIds = new Set(ingredients.map((i) => i.id));
  const lineList = (v: unknown): RecipeLine[] =>
    (Array.isArray(v) ? v : [])
      .filter((l): l is Record<string, unknown> => !!l && typeof l === 'object')
      .map((l) => ({ ingredientId: str(l.ingredientId), quantity: num(l.quantity) }))
      .filter((l) => l.ingredientId);
  const stepList = (v: unknown): string[] => (Array.isArray(v) ? v : []).map(str).filter((s) => s.trim());

  const mixers: Mixer[] = (Array.isArray(obj.mixers) ? obj.mixers : [])
    .filter((m): m is Record<string, unknown> => !!m && typeof m === 'object')
    .map((m) => ({
      id: str(m.id) || newId('mix'),
      name: str(m.name).trim(),
      unit: str(m.unit) === 'g' ? ('g' as const) : ('ml' as const),
      lines: lineList(m.lines),
      batchYield: num(m.batchYield) > 0 ? num(m.batchYield) : 0,
      shelfLife: str(m.shelfLife),
      steps: stepList(m.steps),
      notes: str(m.notes),
    }))
    .filter((m) => m.name && !ingIds.has(m.id));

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
      lines: lineList(d.lines),
      steps: stepList(d.steps),
      notes: str(d.notes),
    }))
    .filter((d) => d.name);

  const target = num(obj.targetCostPct);
  return {
    ingredients,
    mixers,
    drinks,
    targetCostPct: target > 0 && target < 1 ? target : DEFAULT_TARGET_COST_PCT,
  };
}

export function emptyBook(): DrinkBook {
  return { ingredients: [], mixers: [], drinks: [], targetCostPct: DEFAULT_TARGET_COST_PCT };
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
  addedMixers: number;
  skippedDrinks: string[];
}

/**
 * Adds the drinks, mixers and ingredients from `extra` that `book` does not have yet
 * (matched by name, ignoring case). Nothing already in `book` is changed.
 */
export function mergeBooks(book: DrinkBook, extra: DrinkBook): MergeResult {
  const key = (s: string) => s.trim().toLowerCase();
  const taken = new Set([...book.ingredients, ...book.mixers].map((x) => x.id));
  const byName = new Map<string, string>(
    [...book.ingredients, ...book.mixers].map((x) => [key(x.name), x.id])
  );
  const idMap = new Map<string, string>();
  const claim = (id: string, prefix: string) => {
    const out = taken.has(id) ? newId(prefix) : id;
    taken.add(out);
    return out;
  };

  const ingredients = [...book.ingredients];
  for (const ing of extra.ingredients) {
    const existing = byName.get(key(ing.name));
    if (existing) {
      idMap.set(ing.id, existing);
      continue;
    }
    const id = claim(ing.id, 'ing');
    ingredients.push({ ...ing, id });
    byName.set(key(ing.name), id);
    idMap.set(ing.id, id);
  }

  const newMixers: Mixer[] = [];
  for (const m of extra.mixers ?? []) {
    const existing = byName.get(key(m.name));
    if (existing) {
      idMap.set(m.id, existing);
      continue;
    }
    const id = claim(m.id, 'mix');
    newMixers.push({ ...m, id });
    byName.set(key(m.name), id);
    idMap.set(m.id, id);
  }
  const remap = (lines: RecipeLine[]) =>
    lines.map((l) => ({ ...l, ingredientId: idMap.get(l.ingredientId) ?? l.ingredientId }));
  const mixers = [...book.mixers, ...newMixers.map((m) => ({ ...m, lines: remap(m.lines) }))];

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
      lines: remap(d.lines),
    });
    drinkNames.add(key(d.name));
  }
  return {
    book: { ...book, ingredients, mixers, drinks },
    addedDrinks: drinks.length - book.drinks.length,
    addedIngredients: ingredients.length - book.ingredients.length,
    addedMixers: newMixers.length,
    skippedDrinks,
  };
}

/**
 * Lists imported before mixers had their own recipes hold each house-made mixer as an
 * ingredient with a fixed batch price, under the mixer's ID. This swaps those for the
 * mixer recipes in `seed`, so their cost follows the ingredient prices. Any ingredient a
 * recipe needs that the list no longer has is added back from `seed`.
 */
export function upgradeHouseMixers(book: DrinkBook, seed: DrinkBook) {
  const key = (s: string) => s.trim().toLowerCase();
  const toConvert = seed.mixers.filter(
    (m) => !book.mixers.some((x) => x.id === m.id) && book.ingredients.some((i) => i.id === m.id)
  );
  if (toConvert.length === 0) return { book, converted: 0, addedIngredients: 0 };
  const convertIds = new Set(toConvert.map((m) => m.id));
  let ingredients = book.ingredients.filter((i) => !convertIds.has(i.id));
  const have = new Set([...ingredients.map((i) => i.id), ...book.mixers.map((m) => m.id), ...convertIds]);
  const byName = new Map(ingredients.map((i) => [key(i.name), i.id]));
  const seedIng = new Map(seed.ingredients.map((i) => [i.id, i]));
  const idMap = new Map<string, string>();
  const added: Ingredient[] = [];
  const needIds = new Set(toConvert.flatMap((m) => m.lines.map((l) => l.ingredientId)));
  for (const id of needIds) {
    if (have.has(id)) continue;
    const ing = seedIng.get(id);
    if (!ing) continue;
    const same = byName.get(key(ing.name));
    if (same) idMap.set(id, same);
    else {
      added.push(ing);
      have.add(id);
    }
  }
  ingredients = [...ingredients, ...added];
  const mixers = [
    ...book.mixers,
    ...toConvert.map((m) => ({
      ...m,
      lines: m.lines.map((l) => ({ ...l, ingredientId: idMap.get(l.ingredientId) ?? l.ingredientId })),
    })),
  ];
  return { book: { ...book, ingredients, mixers }, converted: toConvert.length, addedIngredients: added.length };
}

/**
 * Takes out menu drinks that were imported earlier and have since been removed,
 * matched by the ID they were imported under (drinks keyed in by hand never match).
 * Their ingredients go too, unless another drink or a mixer still uses them.
 */
export function removeRetired(book: DrinkBook, drinkIds: string[], ingredientIds: string[]) {
  const retired = new Set(drinkIds);
  const drinks = book.drinks.filter((d) => !retired.has(d.id));
  const stillUsed = new Set([...drinks, ...book.mixers].flatMap((d) => d.lines.map((l) => l.ingredientId)));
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
