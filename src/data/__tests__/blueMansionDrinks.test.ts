import { describe, expect, it } from 'vitest';
import { BLUE_MANSION_DRINKS, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS } from '../blueMansionDrinks';
import workbookCosts from './workbookDrinkCosts.json';
import workbookMixerCosts from './workbookMixerCosts.json';
import type { DrinkBook } from '../../utils/drinkCosting';
import {
  costDrink,
  costIndex,
  costMixer,
  emptyBook,
  mergeBooks,
  removeRetired,
  sanitizeBook,
  upgradeHouseMixers,
} from '../../utils/drinkCosting';
import { buildDrinksPdf } from '../../utils/drinkPdf';

const book = BLUE_MANSION_DRINKS;
const expected = workbookCosts as Record<string, number>;
const expectedMixers = workbookMixerCosts as Record<string, number>;

describe('Blue Mansion drinks from the costing workbook', () => {
  it('has every drink and ingredient, with every recipe line pointing at a real ingredient', () => {
    expect(book.drinks).toHaveLength(40);
    expect(book.drinks.some((d) => d.category === 'Bottled')).toBe(false);
    expect(book.drinks.some((d) => /alcohol/i.test(d.notes))).toBe(false);
    expect(book.ingredients.some((i) => /\b(rum|gin|vodka|whiskey|tequila|wine|beer|cider)\b|triple sec/i.test(i.name))).toBe(false);
    expect(book.ingredients).toHaveLength(40);
    expect(book.mixers).toHaveLength(8);
    const ids = new Set([...book.ingredients, ...book.mixers].map((i) => i.id));
    expect(ids.size).toBe(48);
    for (const d of [...book.drinks, ...book.mixers]) {
      for (const l of d.lines) expect(ids.has(l.ingredientId), `${d.name}: ${l.ingredientId}`).toBe(true);
    }
    // No ingredient is left over that nothing uses
    const used = new Set([...book.drinks, ...book.mixers].flatMap((d) => d.lines.map((l) => l.ingredientId)));
    expect(book.ingredients.filter((i) => !used.has(i.id)).map((i) => i.name)).toEqual([]);
  });

  it('costs every drink exactly as the workbook does', () => {
    expect(Object.keys(expected)).toHaveLength(40);
    for (const d of book.drinks) {
      expect(costDrink(d, book.ingredients, book.mixers).totalCost, d.name).toBeCloseTo(expected[d.name], 4);
    }
  });

  it('costs every mixer per ml exactly as the workbook does, with its SOP', () => {
    expect(Object.keys(expectedMixers).sort()).toEqual(book.mixers.map((m) => m.name).sort());
    const index = costIndex(book.ingredients, book.mixers);
    for (const m of book.mixers) {
      expect(costMixer(m, index).costPerUnit, m.name).toBeCloseTo(expectedMixers[m.name], 8);
      expect(m.steps.length, m.name).toBeGreaterThan(0);
      expect(m.shelfLife, m.name).toMatch(/chilled/);
    }
    const syrup = costMixer(book.mixers.find((m) => m.name === 'Simple syrup (1:1)')!, index);
    expect(syrup.batchYield).toBe(2000);
    expect(syrup.batchCost).toBeCloseTo(6.4, 6);
  });

  it('passes an ingredient price change through the mixers to the drinks', () => {
    const sugar = book.ingredients.find((i) => i.name === 'Caster sugar')!;
    const dearer = {
      ...book,
      ingredients: book.ingredients.map((i) => (i.id === sugar.id ? { ...i, packPrice: i.packPrice * 2 } : i)),
    };
    const before = costIndex(book.ingredients, book.mixers);
    const after = costIndex(dearer.ingredients, dearer.mixers);
    expect(after.get('ing_simple-syrup-1-1')!.costPerUnit).toBeGreaterThan(before.get('ing_simple-syrup-1-1')!.costPerUnit);
    expect(after.get('ing_mangga-mixer')!.costPerUnit).toBeGreaterThan(before.get('ing_mangga-mixer')!.costPerUnit);
    const spritz = book.drinks.find((d) => d.name === 'Mangga Spritz')!;
    expect(costDrink(spritz, after).totalCost).toBeGreaterThan(costDrink(spritz, before).totalCost);
  });

  it('survives a backup and restore unchanged', () => {
    const restored = sanitizeBook(JSON.parse(JSON.stringify(book)));
    expect(restored.ingredients).toHaveLength(book.ingredients.length);
    expect(restored.mixers).toEqual(book.mixers);
    for (const d of restored.drinks) {
      expect(costDrink(d, restored.ingredients, restored.mixers).totalCost, d.name).toBeCloseTo(expected[d.name], 4);
    }
  });

  it('builds the full PDF', () => {
    // summary (spills onto more pages) + one page per drink + one per mixer + price list
    expect(buildDrinksPdf(book).getNumberOfPages()).toBeGreaterThan(48);
  });

  it('builds a mixer SOP on its own, and drink PDFs without mixers unless asked', () => {
    const mangga = book.mixers.find((m) => m.name === 'Mangga mixer')!;
    expect(buildDrinksPdf(book, { drinkIds: [], mixerIds: [mangga.id], summary: false, priceList: 'none' }).getNumberOfPages()).toBe(1);
    const spritz = book.drinks.find((d) => d.name === 'Mangga Spritz')!;
    expect(buildDrinksPdf(book, { drinkIds: [spritz.id], summary: false, priceList: 'none' }).getNumberOfPages()).toBe(1);
    expect(
      buildDrinksPdf(book, { drinkIds: [spritz.id], mixerIds: [mangga.id], summary: true, priceList: 'used' }).getNumberOfPages()
    ).toBe(4);
  });
});

describe('adding the menu drinks to an existing list', () => {
  it('adds everything to an empty list', () => {
    const r = mergeBooks(emptyBook(), book);
    expect(r.addedDrinks).toBe(40);
    expect(r.addedIngredients).toBe(book.ingredients.length);
    expect(r.addedMixers).toBe(8);
  });

  it('keeps drinks and ingredients already keyed in, and links new drinks to them', () => {
    const mine = {
      ...emptyBook(),
      ingredients: [{ id: 'my-soda', name: 'SODA WATER', unit: 'ml' as const, packSize: 325, packPrice: 9 }],
      drinks: [{ ...book.drinks[0], id: 'my-spritz', lines: [] }],
    };
    const r = mergeBooks(mine, book);
    expect(r.skippedDrinks).toEqual([book.drinks[0].name]);
    expect(r.addedDrinks).toBe(39);
    expect(r.book.ingredients.find((i) => i.name === 'SODA WATER')?.packPrice).toBe(9);
    expect(r.book.ingredients.filter((i) => i.name.toLowerCase() === 'soda water')).toHaveLength(1);
    const sugarcane = r.book.drinks.find((d) => d.name === 'Sugarcane Lime')!;
    expect(sugarcane.lines.some((l) => l.ingredientId === 'my-soda')).toBe(true);
  });

  it('adds nothing the second time', () => {
    const once = mergeBooks(emptyBook(), book).book;
    const twice = mergeBooks(once, book);
    expect(twice.addedDrinks).toBe(0);
    expect(twice.addedIngredients).toBe(0);
    expect(twice.addedMixers).toBe(0);
  });
});

describe('lists saved when mixers were ingredients with a fixed price', () => {
  // How the mixers were stored before they had their own recipes
  const index = costIndex(book.ingredients, book.mixers);
  const frozen = book.mixers.map((m) => {
    const c = costMixer(m, index);
    return {
      id: m.id,
      name: m.name,
      unit: 'ml' as const,
      packSize: c.batchYield,
      packPrice: c.batchCost,
      supplier: 'House-made (prep recipe)',
      notes: 'House-made batch',
    };
  });
  const oldBook: DrinkBook = {
    ...book,
    mixers: [],
    // Caster sugar was only shown as used by mixers, and someone deleted it
    ingredients: [...book.ingredients.filter((i) => i.name !== 'Caster sugar'), ...frozen],
  };

  it('moves them into the mixers with their recipes, adding back missing ingredients, and keeps the costs', () => {
    const before = new Map(oldBook.drinks.map((d) => [d.id, costDrink(d, oldBook.ingredients, oldBook.mixers).totalCost]));
    const u = upgradeHouseMixers(oldBook, book);
    expect(u.converted).toBe(8);
    expect(u.addedIngredients).toBe(1);
    expect(u.book.mixers).toHaveLength(8);
    expect(u.book.ingredients).toHaveLength(40);
    expect(u.book.ingredients.some((i) => i.supplier === 'House-made (prep recipe)')).toBe(false);
    for (const d of u.book.drinks) {
      expect(costDrink(d, u.book.ingredients, u.book.mixers).totalCost, d.name).toBeCloseTo(before.get(d.id)!, 6);
    }
    expect(upgradeHouseMixers(u.book, book).converted).toBe(0);
  });

  it('links mixer recipes to an ingredient the owner re-keyed under another ID', () => {
    const rekeyed: DrinkBook = {
      ...oldBook,
      ingredients: [...oldBook.ingredients, { id: 'my-sugar', name: 'caster sugar', unit: 'g', packSize: 1000, packPrice: 3.2 }],
    };
    const u = upgradeHouseMixers(rekeyed, book);
    expect(u.addedIngredients).toBe(0);
    const syrup = u.book.mixers.find((m) => m.name === 'Simple syrup (1:1)')!;
    expect(syrup.lines.map((l) => l.ingredientId)).toContain('my-sugar');
  });
});

describe('taking removed drinks out of lists saved before', () => {
  const ing = (id: string) => ({ id, name: id, unit: 'ml' as const, packSize: 700, packPrice: 100 });
  const oldDrinks = REMOVED_MENU_DRINK_IDS.map((id, n) => ({
    ...book.drinks[0],
    id,
    name: `Old drink ${n}`,
    lines: [{ ingredientId: REMOVED_MENU_INGREDIENT_IDS[n % REMOVED_MENU_INGREDIENT_IDS.length], quantity: 45 }],
  }));
  const oldBook = {
    ...book,
    drinks: [...book.drinks, ...oldDrinks],
    ingredients: [...book.ingredients, ...REMOVED_MENU_INGREDIENT_IDS.map(ing)],
  };

  it('removes the 69 imported bottled and alcoholic drinks and the 69 ingredients only they used, nothing else', () => {
    expect(REMOVED_MENU_DRINK_IDS).toHaveLength(69);
    expect(REMOVED_MENU_INGREDIENT_IDS).toHaveLength(69);
    const r = removeRetired(oldBook, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS);
    expect(r.removedDrinks).toBe(69);
    expect(r.removedIngredients).toBe(69);
    expect(r.book.drinks.map((d) => d.id)).toEqual(book.drinks.map((d) => d.id));
    expect(r.book.ingredients.map((i) => i.id)).toEqual(book.ingredients.map((i) => i.id));
  });

  it('keeps drinks keyed in by hand, and an ingredient one of them still uses', () => {
    const gin = REMOVED_MENU_INGREDIENT_IDS.find((id) => id.includes('gin'))!;
    const mine = { ...book.drinks[0], id: 'drk_hand', name: 'My G&T', lines: [{ ingredientId: gin, quantity: 45 }] };
    const r = removeRetired({ ...oldBook, drinks: [...oldBook.drinks, mine] }, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS);
    expect(r.book.drinks.some((d) => d.name === 'My G&T')).toBe(true);
    expect(r.book.ingredients.some((i) => i.id === gin)).toBe(true);
    expect(r.removedIngredients).toBe(68);
  });
});
