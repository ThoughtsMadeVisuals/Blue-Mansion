import { describe, expect, it } from 'vitest';
import { BLUE_MANSION_DRINKS, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS } from '../blueMansionDrinks';
import workbookCosts from './workbookDrinkCosts.json';
import { costDrink, emptyBook, mergeBooks, removeRetired, sanitizeBook } from '../../utils/drinkCosting';
import { buildDrinksPdf } from '../../utils/drinkPdf';

const book = BLUE_MANSION_DRINKS;
const expected = workbookCosts as Record<string, number>;

describe('Blue Mansion drinks from the costing workbook', () => {
  it('has every drink and ingredient, with every recipe line pointing at a real ingredient', () => {
    expect(book.drinks).toHaveLength(40);
    expect(book.drinks.some((d) => d.category === 'Bottled')).toBe(false);
    expect(book.drinks.some((d) => /alcohol/i.test(d.notes))).toBe(false);
    expect(book.ingredients.some((i) => /\b(rum|gin|vodka|whiskey|tequila|wine|beer|cider)\b|triple sec/i.test(i.name))).toBe(false);
    const ids = new Set(book.ingredients.map((i) => i.id));
    for (const d of book.drinks) {
      for (const l of d.lines) expect(ids.has(l.ingredientId), `${d.name}: ${l.ingredientId}`).toBe(true);
    }
  });

  it('costs every drink exactly as the workbook does', () => {
    expect(Object.keys(expected)).toHaveLength(40);
    for (const d of book.drinks) {
      expect(costDrink(d, book.ingredients).totalCost, d.name).toBeCloseTo(expected[d.name], 4);
    }
  });

  it('survives a backup and restore unchanged', () => {
    const restored = sanitizeBook(JSON.parse(JSON.stringify(book)));
    expect(restored.ingredients).toHaveLength(book.ingredients.length);
    for (const d of restored.drinks) {
      expect(costDrink(d, restored.ingredients).totalCost, d.name).toBeCloseTo(expected[d.name], 4);
    }
  });

  it('builds the full PDF', () => {
    // summary (spills onto more pages) + one page per drink + price list
    expect(buildDrinksPdf(book).getNumberOfPages()).toBeGreaterThan(40);
  });
});

describe('adding the menu drinks to an existing list', () => {
  it('adds everything to an empty list', () => {
    const r = mergeBooks(emptyBook(), book);
    expect(r.addedDrinks).toBe(40);
    expect(r.addedIngredients).toBe(book.ingredients.length);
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
