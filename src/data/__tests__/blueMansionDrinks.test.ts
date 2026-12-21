import { describe, expect, it } from 'vitest';
import { BLUE_MANSION_DRINKS } from '../blueMansionDrinks';
import workbookCosts from './workbookDrinkCosts.json';
import { costDrink, emptyBook, mergeBooks, sanitizeBook } from '../../utils/drinkCosting';
import { buildDrinksPdf } from '../../utils/drinkPdf';

const book = BLUE_MANSION_DRINKS;
const expected = workbookCosts as Record<string, number>;

describe('Blue Mansion drinks from the costing workbook', () => {
  it('has every drink and ingredient, with every recipe line pointing at a real ingredient', () => {
    expect(book.drinks).toHaveLength(109);
    const ids = new Set(book.ingredients.map((i) => i.id));
    for (const d of book.drinks) {
      for (const l of d.lines) expect(ids.has(l.ingredientId), `${d.name}: ${l.ingredientId}`).toBe(true);
    }
  });

  it('costs every drink exactly as the workbook does', () => {
    expect(Object.keys(expected)).toHaveLength(109);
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
    expect(buildDrinksPdf(book).getNumberOfPages()).toBeGreaterThan(110);
  });
});

describe('adding the menu drinks to an existing list', () => {
  it('adds everything to an empty list', () => {
    const r = mergeBooks(emptyBook(), book);
    expect(r.addedDrinks).toBe(109);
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
    expect(r.addedDrinks).toBe(108);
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
