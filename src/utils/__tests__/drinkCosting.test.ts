import { describe, expect, it } from 'vitest';
import type { Drink, DrinkBook, Ingredient } from '../drinkCosting';
import { costDrink, costPerUnit, drinksUsing, formatQty, sanitizeBook } from '../drinkCosting';
import { buildDrinksPdf } from '../drinkPdf';

const gin: Ingredient = { id: 'gin', name: 'Gin', unit: 'ml', packSize: 700, packPrice: 140 };
const tonic: Ingredient = { id: 'tonic', name: 'Tonic water', unit: 'ml', packSize: 200, packPrice: 4 };
const lime: Ingredient = { id: 'lime', name: 'Lime wedge', unit: 'pc', packSize: 10, packPrice: 3 };

const gt: Drink = {
  id: 'gt',
  name: 'Gin & Tonic',
  category: 'Highball',
  glassware: 'Highball',
  garnish: 'Lime wedge',
  sellingPrice: 32,
  lines: [
    { ingredientId: 'gin', quantity: 45 },
    { ingredientId: 'tonic', quantity: 150 },
    { ingredientId: 'lime', quantity: 1 },
  ],
  steps: ['Fill glass with ice', 'Add gin', 'Top with tonic', 'Garnish'],
  notes: '',
};

describe('drink costing', () => {
  it('works out cost per unit from the pack', () => {
    expect(costPerUnit(gin)).toBeCloseTo(0.2);
    expect(costPerUnit({ packSize: 0, packPrice: 10 })).toBe(0);
  });

  it('adds up each ingredient line', () => {
    const c = costDrink(gt, [gin, tonic, lime]);
    // 45 × 0.20 + 150 × 0.02 + 1 × 0.30
    expect(c.totalCost).toBeCloseTo(9 + 3 + 0.3);
    expect(c.grossProfit).toBeCloseTo(32 - 12.3);
    expect(c.costPct).toBeCloseTo(12.3 / 32);
    expect(c.missingCount).toBe(0);
  });

  it('flags a deleted ingredient and costs it at zero', () => {
    const c = costDrink(gt, [gin, tonic]);
    expect(c.missingCount).toBe(1);
    expect(c.totalCost).toBeCloseTo(12);
  });

  it('has no cost % without a selling price', () => {
    expect(costDrink({ ...gt, sellingPrice: 0 }, [gin]).costPct).toBeNull();
  });

  it('finds drinks that use an ingredient', () => {
    expect(drinksUsing('gin', [gt]).map((d) => d.name)).toEqual(['Gin & Tonic']);
    expect(drinksUsing('rum', [gt])).toEqual([]);
  });

  it('formats amounts', () => {
    expect(formatQty(45, 'ml')).toBe('45 ml');
    expect(formatQty(1, 'pc')).toBe('1 pc');
    expect(formatQty(2.5, 'pc')).toBe('2.5 pcs');
  });
});

describe('backup files', () => {
  it('drops malformed entries and keeps good ones', () => {
    const book = sanitizeBook({
      ingredients: [gin, { name: '' }, null, { id: 'x', name: 'Sugar', unit: 'cups', packSize: '1000', packPrice: 5 }],
      drinks: [gt, { name: '' }],
      targetCostPct: 5,
    });
    expect(book.ingredients.map((i) => i.name)).toEqual(['Gin', 'Sugar']);
    expect(book.ingredients[1]).toMatchObject({ unit: 'ml', packSize: 1000 });
    expect(book.drinks).toHaveLength(1);
    expect(book.targetCostPct).toBe(0.3);
  });

  it('reads garbage as an empty book', () => {
    expect(sanitizeBook('nope')).toMatchObject({ ingredients: [], drinks: [] });
  });
});

describe('PDF', () => {
  const book: DrinkBook = { ingredients: [gin, tonic, lime], drinks: [gt, { ...gt, id: 'b', name: 'Big G&T' }], targetCostPct: 0.3 };

  it('has a summary page, one page per drink and a price list', () => {
    const doc = buildDrinksPdf(book);
    expect(doc.getNumberOfPages()).toBe(4);
  });

  it('builds a single-drink SOP', () => {
    expect(buildDrinksPdf(book, gt).getNumberOfPages()).toBe(1);
  });
});
