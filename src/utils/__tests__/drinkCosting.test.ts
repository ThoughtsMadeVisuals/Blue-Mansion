import { describe, expect, it } from 'vitest';
import type { Drink, DrinkBook, Ingredient, Mixer } from '../drinkCosting';
import {
  costDrink,
  costIndex,
  costMixer,
  costPerUnit,
  drinksUsing,
  emptyBook,
  emptyDrink,
  formatQty,
  mergeBooks,
  mixersUsing,
  sanitizeBook,
  targetFor,
  usedIds,
} from '../drinkCosting';
import { buildDrinksPdf, pdfFileName } from '../drinkPdf';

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
  const book: DrinkBook = { ingredients: [gin, tonic, lime], mixers: [], drinks: [gt, { ...gt, id: 'b', name: 'Big G&T' }], targetCostPct: 0.3 };

  it('has a summary page, one page per drink and a price list', () => {
    const doc = buildDrinksPdf(book);
    expect(doc.getNumberOfPages()).toBe(4);
  });

  it('builds a single-drink SOP', () => {
    expect(buildDrinksPdf(book, { drinkIds: [gt.id], summary: false, priceList: 'none' }).getNumberOfPages()).toBe(1);
  });

  it('builds only the chosen drinks, with or without summary and price list', () => {
    const pages = (o: Parameters<typeof buildDrinksPdf>[1]) => buildDrinksPdf(book, o).getNumberOfPages();
    expect(pages({ drinkIds: ['b'], summary: true, priceList: 'used' })).toBe(3);
    expect(pages({ drinkIds: ['b'], summary: false, priceList: 'used' })).toBe(2);
    expect(pages({ drinkIds: ['gt', 'b'], summary: false, priceList: 'none' })).toBe(2);
    expect(pages({ drinkIds: [], summary: true, priceList: 'all' })).toBe(1);
  });

  it('names the file after what is in it', () => {
    expect(pdfFileName(book, { drinkIds: ['gt'], summary: false, priceList: 'none' })).toMatch(/^SOP_Gin_Tonic_\d{4}-\d\d-\d\d\.pdf$/);
    expect(pdfFileName(book, { drinkIds: ['gt'], summary: true, priceList: 'used', label: 'Highball' })).toMatch(/_SOP_Costing_Highball_/);
    expect(pdfFileName(book, { summary: true, priceList: 'all' })).toMatch(/^Blue_Mansion_Drinks_SOP_Costing_\d{4}/);
  });
});

describe('usable yield and per-drink targets', () => {
  it('costs fresh fruit on the part you can use', () => {
    // RM 1.90 a lemon, 120 g, 35% juice → RM 0.0452 per g of juice
    const lemon = { id: 'l', name: 'Lemon', unit: 'g' as const, packSize: 120, packPrice: 1.9, yieldPct: 0.35 };
    expect(costPerUnit(lemon)).toBeCloseTo(1.9 / 42, 6);
    expect(costPerUnit({ ...lemon, yieldPct: 0 })).toBeCloseTo(1.9 / 120, 6);
  });

  it("uses a drink's own target, or the default", () => {
    expect(targetFor({ targetCostPct: 0.2 }, { targetCostPct: 0.3 })).toBe(0.2);
    expect(targetFor({}, { targetCostPct: 0.3 })).toBe(0.3);
  });

  it('takes a minus amount off the cost (e.g. swapping milk for oat milk)', () => {
    const milk: Ingredient = { id: 'm', name: 'Milk', unit: 'ml', packSize: 1000, packPrice: 8 };
    const oat: Ingredient = { id: 'o', name: 'Oat milk', unit: 'ml', packSize: 1000, packPrice: 15 };
    const swap: Drink = { ...gt, lines: [{ ingredientId: 'o', quantity: 200 }, { ingredientId: 'm', quantity: -200 }] };
    expect(costDrink(swap, [milk, oat]).totalCost).toBeCloseTo(1.4);
    expect(sanitizeBook({ drinks: [swap], ingredients: [] }).drinks[0].lines[1].quantity).toBe(-200);
  });
});

describe('money display', () => {
  it('rounds half a sen up like the spreadsheet', async () => {
    const { formatRM } = await import('../formatters');
    expect(formatRM(0.1 + 0.705 + 2 - 0.0000000000000004)).toBe('RM 2.81');
    expect(formatRM(2.8049999999999997)).toBe('RM 2.81');
    expect(formatRM(2.804)).toBe('RM 2.80');
    expect(formatRM(-1.005)).toBe('RM -1.01');
  });
});

describe('house-made mixers', () => {
  const sugar: Ingredient = { id: 'sugar', name: 'Sugar', unit: 'g', packSize: 1000, packPrice: 4 };
  const water: Ingredient = { id: 'water', name: 'Water', unit: 'ml', packSize: 1000, packPrice: 0 };
  const syrup: Mixer = {
    id: 'syrup', name: 'Syrup', unit: 'ml', lines: [{ ingredientId: 'sugar', quantity: 500 }, { ingredientId: 'water', quantity: 500 }],
    batchYield: 0, shelfLife: '2 weeks', steps: ['Dissolve'], notes: '',
  };
  const cordial: Mixer = {
    ...syrup, id: 'cordial', name: 'Cordial', lines: [{ ingredientId: 'syrup', quantity: 200 }, { ingredientId: 'water', quantity: 200 }],
    batchYield: 300,
  };

  it('works out cost per ml from the batch, using a set yield or the sum of amounts', () => {
    const index = costIndex([sugar, water], [syrup, cordial]);
    expect(index.get('syrup')!.costPerUnit).toBeCloseTo(0.002, 10); // RM 2 for 1000 ml
    expect(costMixer(cordial, index)).toMatchObject({ batchYield: 300, circular: false });
    expect(index.get('cordial')!.costPerUnit).toBeCloseTo((200 * 0.002) / 300, 10);
  });

  it('lets drinks use a mixer like an ingredient', () => {
    const drink: Drink = { ...emptyDrink(), name: 'Lemonade', sellingPrice: 10, lines: [{ ingredientId: 'syrup', quantity: 30 }] };
    const c = costDrink(drink, [sugar, water], [syrup]);
    expect(c.totalCost).toBeCloseTo(0.06, 10);
    expect(c.lines[0]).toMatchObject({ name: 'Syrup', unit: 'ml', mixer: true, missing: false });
  });

  it('costs a mixer that contains itself as 0 instead of looping', () => {
    const a: Mixer = { ...syrup, id: 'a', name: 'A', lines: [{ ingredientId: 'b', quantity: 10 }] };
    const b: Mixer = { ...syrup, id: 'b', name: 'B', lines: [{ ingredientId: 'a', quantity: 10 }, { ingredientId: 'sugar', quantity: 10 }] };
    const index = costIndex([sugar], [a, b]);
    expect(index.get('a')!.circular).toBe(true);
    expect(index.get('a')!.costPerUnit).toBe(0);
    expect(costMixer(b, index).circular).toBe(true);
  });

  it('finds what a set of drinks and mixers needs, down through mixers', () => {
    const drink: Drink = { ...emptyDrink(), lines: [{ ingredientId: 'cordial', quantity: 30 }] };
    expect([...usedIds([drink], [], [syrup, cordial])].sort()).toEqual(['cordial', 'sugar', 'syrup', 'water']);
    expect(mixersUsing('syrup', [syrup, cordial]).map((m) => m.id)).toEqual(['cordial']);
  });

  it('reads mixers from a backup, dropping one whose ID clashes with an ingredient', () => {
    const book = sanitizeBook({ ingredients: [sugar], mixers: [syrup, { ...syrup, id: 'sugar' }, { name: '' }] });
    expect(book.mixers.map((m) => m.id)).toEqual(['syrup']);
    expect(sanitizeBook({ ingredients: [] }).mixers).toEqual([]);
  });

  it('merges mixers by name and relinks the recipes', () => {
    const mine: DrinkBook = { ...emptyBook(), ingredients: [{ ...sugar, id: 'my-sugar' }] };
    const r = mergeBooks(mine, { ...emptyBook(), ingredients: [sugar, water], mixers: [syrup, cordial] });
    expect(r.addedMixers).toBe(2);
    expect(r.book.mixers[0].lines[0].ingredientId).toBe('my-sugar');
    expect(r.book.mixers[1].lines[0].ingredientId).toBe('syrup');
  });
});
