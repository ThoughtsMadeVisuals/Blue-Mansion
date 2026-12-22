// Generated from costing/Drinks_SOP_Costing.xlsx (branch claude/elegant-gates-toq3w7, 18 Dec 2026).
// Ingredient prices: Mangga inventory, September 2026. House-made mixers are prep recipes, costed live from these prices.
import type { DrinkBook } from '../utils/drinkCosting';

export const BLUE_MANSION_DRINKS: DrinkBook = {
  "ingredients": [
    {
      "id": "ing_water",
      "name": "Water",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 0,
      "notes": "Base. For syrups, juices and prep"
    },
    {
      "id": "ing_caster-sugar",
      "name": "Caster sugar",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 6.4,
      "supplier": "Inventory Sep 2026",
      "notes": "Dry goods."
    },
    {
      "id": "ing_salt",
      "name": "Salt",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 1.2,
      "supplier": "Inventory Sep 2026",
      "notes": "Dry goods."
    },
    {
      "id": "ing_basil-seeds",
      "name": "Basil seeds",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 25,
      "supplier": "Inventory Sep 2026",
      "notes": "Dry goods. 1 tbsp ~10 g"
    },
    {
      "id": "ing_lemon-fresh-juiced",
      "name": "Lemon (fresh, juiced)",
      "unit": "g",
      "packSize": 120,
      "packPrice": 1.9,
      "yieldPct": 0.35,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. Check: RM1.90 per lemon, ~120 g, ~35% juice"
    },
    {
      "id": "ing_lime-juice-bottled",
      "name": "Lime juice (bottled)",
      "unit": "ml",
      "packSize": 500,
      "packPrice": 5.2,
      "supplier": "Inventory Sep 2026",
      "notes": "Juice. Check: 500 ml bottle assumed"
    },
    {
      "id": "ing_orange-whole",
      "name": "Orange (whole)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 1.3,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. ~80 ml juice per orange"
    },
    {
      "id": "ing_green-apple-whole",
      "name": "Green apple (whole)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 1.6,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. ~3 apples per 250 ml juice"
    },
    {
      "id": "ing_pineapple-fresh-juiced",
      "name": "Pineapple (fresh, juiced)",
      "unit": "g",
      "packSize": 1500,
      "packPrice": 4.3,
      "yieldPct": 0.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. Check: per fruit, ~1.5 kg, ~50% juice"
    },
    {
      "id": "ing_watermelon-fresh-juiced",
      "name": "Watermelon (fresh, juiced)",
      "unit": "g",
      "packSize": 3000,
      "packPrice": 5,
      "yieldPct": 0.6,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. Check: per fruit, ~3 kg, ~60% juice"
    },
    {
      "id": "ing_coconut-whole",
      "name": "Coconut (whole)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 5.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit."
    },
    {
      "id": "ing_lychee-in-syrup-can",
      "name": "Lychee in syrup (can)",
      "unit": "g",
      "packSize": 565,
      "packPrice": 7.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. Syrup and fruit costed by weight"
    },
    {
      "id": "ing_mango-puree",
      "name": "Mango puree",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 42.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Puree. Check: 1 kg tub assumed"
    },
    {
      "id": "ing_passion-fruit-puree",
      "name": "Passion fruit puree",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 51.26,
      "supplier": "Inventory Sep 2026",
      "notes": "Puree. Check: 1 kg tub assumed"
    },
    {
      "id": "ing_strawberry-puree",
      "name": "Strawberry puree",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 34.64,
      "supplier": "Inventory Sep 2026",
      "notes": "Puree. Check: 1 kg tub assumed"
    },
    {
      "id": "ing_monin-coconut-puree",
      "name": "Monin coconut puree",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 60,
      "supplier": "Inventory Sep 2026",
      "notes": "Puree. Check: 1 L bottle assumed"
    },
    {
      "id": "ing_monin-elderflower-syrup",
      "name": "Monin elderflower syrup",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 44,
      "supplier": "Inventory Sep 2026",
      "notes": "Syrup."
    },
    {
      "id": "ing_lemon-syrup",
      "name": "Lemon syrup",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 45,
      "supplier": "Estimate",
      "notes": "Syrup. Not in inventory report"
    },
    {
      "id": "ing_rose-syrup",
      "name": "Rose syrup",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 11.4,
      "supplier": "Inventory Sep 2026",
      "notes": "Syrup."
    },
    {
      "id": "ing_sugarcane-juice",
      "name": "Sugarcane juice",
      "unit": "ml",
      "packSize": 500,
      "packPrice": 5,
      "supplier": "Inventory Sep 2026",
      "notes": "Juice."
    },
    {
      "id": "ing_rtd-coconut-water",
      "name": "RTD coconut water",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 8.9,
      "supplier": "Inventory Sep 2026",
      "notes": "Juice."
    },
    {
      "id": "ing_soda-water",
      "name": "Soda water",
      "unit": "ml",
      "packSize": 325,
      "packPrice": 2.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Mixer. Check: 325 ml can"
    },
    {
      "id": "ing_sprite",
      "name": "Sprite",
      "unit": "ml",
      "packSize": 325,
      "packPrice": 2.2,
      "supplier": "Inventory Sep 2026",
      "notes": "Mixer. Check: 325 ml can"
    },
    {
      "id": "ing_ginger-ale",
      "name": "Ginger ale",
      "unit": "ml",
      "packSize": 325,
      "packPrice": 2.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Mixer. Check: 325 ml can"
    },
    {
      "id": "ing_coffee-beans",
      "name": "Coffee beans",
      "unit": "g",
      "packSize": 500,
      "packPrice": 37.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea. House blend"
    },
    {
      "id": "ing_fresh-milk",
      "name": "Fresh milk",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Dairy."
    },
    {
      "id": "ing_oat-milk",
      "name": "Oat milk",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 9,
      "supplier": "Inventory Sep 2026",
      "notes": "Dairy."
    },
    {
      "id": "ing_tea-bag-chamomile",
      "name": "Tea bag - Chamomile",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_tea-bag-peppermint",
      "name": "Tea bag - Peppermint",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_tea-bag-earl-grey",
      "name": "Tea bag - Earl Grey",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_tea-bag-english-breakfast",
      "name": "Tea bag - English Breakfast",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_tea-bag-green-tea",
      "name": "Tea bag - Green Tea",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.54,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_matcha-powder-shizuoka",
      "name": "Matcha powder (Shizuoka)",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 195,
      "supplier": "Inventory Sep 2026",
      "notes": "Coffee & tea."
    },
    {
      "id": "ing_lime-leaf",
      "name": "Lime leaf",
      "unit": "pc",
      "packSize": 2000,
      "packPrice": 20,
      "supplier": "Inventory Sep 2026",
      "notes": "Garnish. RM20/kg, ~0.5 g per leaf"
    },
    {
      "id": "ing_garnish-mint-sprig-lime-wheel",
      "name": "Garnish: mint sprig & lime wheel",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.07,
      "supplier": "Calculated",
      "notes": "Garnish. ~3 g mint + 1/8 lime"
    },
    {
      "id": "ing_garnish-watermelon-cubes",
      "name": "Garnish: watermelon cubes",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.05,
      "supplier": "Calculated",
      "notes": "Garnish. ~30 g watermelon"
    },
    {
      "id": "ing_garnish-pineapple-leaves",
      "name": "Garnish: pineapple leaves",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0,
      "supplier": "Calculated",
      "notes": "Garnish. Off-cut from juicing"
    },
    {
      "id": "ing_garnish-lychee-canned",
      "name": "Garnish: lychee (canned)",
      "unit": "pc",
      "packSize": 28,
      "packPrice": 7.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Garnish. ~20 g per lychee"
    },
    {
      "id": "ing_ice-cup-straw",
      "name": "Ice, cup & straw",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.3,
      "supplier": "Estimate",
      "notes": "Packaging. Cold drinks. Replace with your cost"
    },
    {
      "id": "ing_hot-drink-sundries",
      "name": "Hot drink sundries",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.15,
      "supplier": "Estimate",
      "notes": "Packaging. Sugar sachet, stirrer, biscuit"
    }
  ],
  "mixers": [
    {
      "id": "ing_simple-syrup-1-1",
      "name": "Simple syrup (1:1)",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_caster-sugar",
          "quantity": 1000
        },
        {
          "ingredientId": "ing_water",
          "quantity": 1000
        }
      ],
      "batchYield": 0,
      "shelfLife": "2 weeks, chilled",
      "steps": [
        "Dissolve sugar in hot water, cool, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_mangga-mixer",
      "name": "Mangga mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_mango-puree",
          "quantity": 500
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 150
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 350
        }
      ],
      "batchYield": 0,
      "shelfLife": "3 days, chilled",
      "steps": [
        "Whisk puree and lime until smooth, add syrup, whisk.",
        "Squeeze bottle, label date.",
        "Shake before use."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_lychee-mixer",
      "name": "Lychee mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_lychee-in-syrup-can",
          "quantity": 65
        },
        {
          "ingredientId": "ing_lemon-fresh-juiced",
          "quantity": 5
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 30
        }
      ],
      "batchYield": 0,
      "shelfLife": "3 days, chilled",
      "steps": [
        "Combine, stir well, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_pineapple-mixer",
      "name": "Pineapple mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_passion-fruit-puree",
          "quantity": 35
        },
        {
          "ingredientId": "ing_pineapple-fresh-juiced",
          "quantity": 30
        },
        {
          "ingredientId": "ing_lemon-fresh-juiced",
          "quantity": 5
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 50
        }
      ],
      "batchYield": 0,
      "shelfLife": "2 days, chilled",
      "steps": [
        "Juice pineapple fresh, combine all, stir, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_strawberry-lime-mixer",
      "name": "Strawberry lime mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_strawberry-puree",
          "quantity": 50
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 50
        }
      ],
      "batchYield": 0,
      "shelfLife": "3 days, chilled",
      "steps": [
        "Whisk together, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_watermelon-elderflower-mixer",
      "name": "Watermelon elderflower mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_watermelon-fresh-juiced",
          "quantity": 916
        },
        {
          "ingredientId": "ing_monin-elderflower-syrup",
          "quantity": 15
        },
        {
          "ingredientId": "ing_lemon-syrup",
          "quantity": 4
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        }
      ],
      "batchYield": 0,
      "shelfLife": "1 day, chilled",
      "steps": [
        "Juice and strain watermelon, add syrups, stir, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet). The workbook notes that 916 g watermelon juice is as written in the original recipe; check whether it should be 91.6 g."
    },
    {
      "id": "ing_pina-colada-mixer",
      "name": "Pina colada mixer",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_pineapple-fresh-juiced",
          "quantity": 30
        },
        {
          "ingredientId": "ing_rtd-coconut-water",
          "quantity": 50
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 40
        }
      ],
      "batchYield": 0,
      "shelfLife": "2 days, chilled",
      "steps": [
        "Combine, stir, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    },
    {
      "id": "ing_limeade-combo",
      "name": "Limeade combo",
      "unit": "ml",
      "lines": [
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 180
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 300
        },
        {
          "ingredientId": "ing_salt",
          "quantity": 12.5
        }
      ],
      "batchYield": 0,
      "shelfLife": "5 days, chilled",
      "steps": [
        "Dissolve salt in lime juice, add syrup, stir, bottle and label."
      ],
      "notes": "Batch size from the drinks costing workbook (Prep Recipes sheet)."
    }
  ],
  "drinks": [
    {
      "id": "drk_ms1",
      "name": "Mangga Spritz",
      "category": "Signature",
      "glassware": "Wine glass",
      "garnish": "Mint sprig & lime wheel",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_mangga-mixer",
          "quantity": 80
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-mint-sprig-lime-wheel",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill wine glass with ice.",
        "Add 80 ml Mangga mixer (shake bottle first).",
        "Top with 80 ml soda water.",
        "Stir gently once - do not shake.",
        "Garnish with mint sprig and lime wheel.",
        "Serve with straw."
      ],
      "notes": "Code: MS1 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mangga mixer: 3 days chilled\nAllergens: None"
    },
    {
      "id": "drk_r1",
      "name": "Sugarcane Lime",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Mint sprig & lime wheel",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_sugarcane-juice",
          "quantity": 80
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 40
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-mint-sprig-lime-wheel",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 80 ml sugarcane juice, 40 ml simple syrup and 15 ml lime juice.",
        "Top with 80 ml soda water.",
        "Stir gently.",
        "Garnish with mint and lime."
      ],
      "notes": "Code: R1 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Sugarcane juice: use same day\nAllergens: None"
    },
    {
      "id": "drk_r2",
      "name": "Rose & Lime with Basil Seeds",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Mint sprig & lime wheel",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_basil-seeds",
          "quantity": 10
        },
        {
          "ingredientId": "ing_rose-syrup",
          "quantity": 80
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-mint-sprig-lime-wheel",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Soak basil seeds in water for 10 min (batch ahead).",
        "Fill highball with ice, add 10 g soaked basil seeds.",
        "Add 80 ml rose syrup and 15 ml lime juice.",
        "Top with 80 ml soda water and stir.",
        "Garnish with mint and lime."
      ],
      "notes": "Code: R2 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Soaked basil seeds: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_r3",
      "name": "Mangga's Limeade",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Mint sprig & lime wheel",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_limeade-combo",
          "quantity": 80
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-mint-sprig-lime-wheel",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 80 ml limeade combo.",
        "Top with 80 ml soda water.",
        "Stir gently, garnish with mint and lime."
      ],
      "notes": "Code: R3 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Limeade combo: 5 days chilled\nAllergens: None"
    },
    {
      "id": "drk_r4",
      "name": "Coconut",
      "category": "Refresher",
      "glassware": "Whole coconut",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coconut-whole",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled coconut from the fridge.",
        "Trim the top and punch an opening.",
        "Wipe the shell clean.",
        "Serve on a coaster with a straw and spoon."
      ],
      "notes": "Code: R4 · Ice: None · Serve: 300 ml\nPrep & shelf life: Whole coconuts: keep chilled, use within 5 days\nAllergens: Coconut"
    },
    {
      "id": "drk_bv1",
      "name": "Sparkling Strawberry Lime",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Mint sprig & lime wheel",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_strawberry-lime-mixer",
          "quantity": 80
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-mint-sprig-lime-wheel",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 80 ml strawberry lime mixer.",
        "Top with 80 ml soda water.",
        "Stir gently, garnish with mint and lime."
      ],
      "notes": "Code: BV1 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mixer: 3 days chilled\nAllergens: None"
    },
    {
      "id": "drk_bv2",
      "name": "Watermelon & Elderflower Cooler",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Watermelon cubes",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_watermelon-elderflower-mixer",
          "quantity": 80
        },
        {
          "ingredientId": "ing_sprite",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-watermelon-cubes",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 80 ml watermelon elderflower mixer.",
        "Top with 80 ml Sprite.",
        "Stir gently, garnish with watermelon cubes."
      ],
      "notes": "Code: BV2 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mixer: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_bv3",
      "name": "Virgin Pina Colada",
      "category": "Refresher",
      "glassware": "Hurricane",
      "garnish": "Pineapple leaves",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_pina-colada-mixer",
          "quantity": 160
        },
        {
          "ingredientId": "ing_monin-coconut-puree",
          "quantity": 20
        },
        {
          "ingredientId": "ing_garnish-pineapple-leaves",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice.",
        "Add 160 ml pina colada mixer and 20 ml coconut puree.",
        "Stir well until combined.",
        "Garnish with pineapple leaves."
      ],
      "notes": "Code: BV3 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mixer: 2 days chilled\nAllergens: Coconut"
    },
    {
      "id": "drk_bv4",
      "name": "Lychee Spritz",
      "category": "Refresher",
      "glassware": "Wine glass",
      "garnish": "2 lychees",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_lychee-mixer",
          "quantity": 80
        },
        {
          "ingredientId": "ing_lime-leaf",
          "quantity": 2
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-lychee-canned",
          "quantity": 2
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill wine glass with ice.",
        "Add 80 ml lychee mixer and 2 lime leaves (clap leaves first).",
        "Top with 80 ml soda water.",
        "Stir gently, garnish with 2 lychees on a pick."
      ],
      "notes": "Code: BV4 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mixer: 3 days chilled\nAllergens: None"
    },
    {
      "id": "drk_bv5",
      "name": "Pineapple Express",
      "category": "Refresher",
      "glassware": "Highball",
      "garnish": "Pineapple leaves",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_pineapple-mixer",
          "quantity": 80
        },
        {
          "ingredientId": "ing_ginger-ale",
          "quantity": 80
        },
        {
          "ingredientId": "ing_garnish-pineapple-leaves",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 80 ml pineapple mixer.",
        "Top with 80 ml ginger ale.",
        "Stir gently, garnish with pineapple leaves."
      ],
      "notes": "Code: BV5 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Mixer: 2 days chilled\nAllergens: None"
    },
    {
      "id": "drk_j1",
      "name": "Mango Juice",
      "category": "Juice",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_mango-puree",
          "quantity": 100
        },
        {
          "ingredientId": "ing_water",
          "quantity": 150
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Add 100 g mango puree and 150 ml cold water to blender.",
        "Blend 10 seconds until smooth.",
        "Pour over ice in a tall glass.",
        "Serve with straw."
      ],
      "notes": "Code: J1 · Ice: Half glass · Serve: 300 ml\nPrep & shelf life: Make to order\nAllergens: None"
    },
    {
      "id": "drk_j2",
      "name": "Apple Juice",
      "category": "Juice",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_green-apple-whole",
          "quantity": 3
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Wash and core 3 green apples.",
        "Run through the juicer.",
        "Skim foam, pour over ice.",
        "Serve with straw."
      ],
      "notes": "Code: J2 · Ice: Half glass · Serve: 300 ml\nPrep & shelf life: Juice to order; serve within 10 min\nAllergens: None"
    },
    {
      "id": "drk_j3",
      "name": "Orange Juice",
      "category": "Juice",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_orange-whole",
          "quantity": 3
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Halve 3 oranges.",
        "Press on the citrus juicer.",
        "Strain seeds, pour over ice.",
        "Serve with straw."
      ],
      "notes": "Code: J3 · Ice: Half glass · Serve: 300 ml\nPrep & shelf life: Juice to order\nAllergens: None"
    },
    {
      "id": "drk_j4",
      "name": "Watermelon Juice",
      "category": "Juice",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_watermelon-fresh-juiced",
          "quantity": 250
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Cut watermelon flesh, remove rind.",
        "Juice the flesh and strain 250 ml.",
        "Pour over ice.",
        "Serve with straw."
      ],
      "notes": "Code: J4 · Ice: Half glass · Serve: 300 ml\nPrep & shelf life: Fresh juice: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_j5",
      "name": "Pineapple Juice",
      "category": "Juice",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 18,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_pineapple-fresh-juiced",
          "quantity": 250
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Peel and core pineapple.",
        "Juice to 250 ml and strain.",
        "Pour over ice.",
        "Serve with straw."
      ],
      "notes": "Code: J5 · Ice: Half glass · Serve: 300 ml\nPrep & shelf life: Fresh juice: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_c1h",
      "name": "Espresso (Hot)",
      "category": "Coffee",
      "glassware": "Espresso cup",
      "garnish": "",
      "sellingPrice": 10,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Serve in a warmed espresso cup with a glass of water."
      ],
      "notes": "Code: C1h · Ice: None · Serve: 60 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: None"
    },
    {
      "id": "drk_c1i",
      "name": "Espresso (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 11,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill a rocks glass with ice.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour over ice and serve."
      ],
      "notes": "Code: C1i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: None"
    },
    {
      "id": "drk_c2h",
      "name": "Americano (Hot)",
      "category": "Coffee",
      "glassware": "Cup & saucer",
      "garnish": "",
      "sellingPrice": 11,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_water",
          "quantity": 150
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill cup with 150 ml hot water.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour espresso over the water."
      ],
      "notes": "Code: C2h · Ice: None · Serve: 60 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: None"
    },
    {
      "id": "drk_c2i",
      "name": "Americano (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_water",
          "quantity": 150
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice and 150 ml cold water.",
        "Add 15 ml simple syrup if requested.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour espresso over and serve with straw."
      ],
      "notes": "Code: C2i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: None"
    },
    {
      "id": "drk_c3h",
      "name": "Piccolo Latte (Hot)",
      "category": "Coffee",
      "glassware": "Piccolo glass",
      "garnish": "",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 60
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec. (ristretto ok)",
        "Steam 60 ml milk to silky texture.",
        "Pour into the piccolo glass with latte art."
      ],
      "notes": "Code: C3h · Ice: None · Serve: 250 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: Dairy"
    },
    {
      "id": "drk_c3i",
      "name": "Piccolo Latte (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 13,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 60
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill small glass with ice.",
        "Add 60 ml cold milk.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour espresso over milk."
      ],
      "notes": "Code: C3i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: Dairy"
    },
    {
      "id": "drk_c4h",
      "name": "Flat White (Hot)",
      "category": "Coffee",
      "glassware": "Cup & saucer",
      "garnish": "",
      "sellingPrice": 14,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 150
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Steam 150 ml milk with thin microfoam.",
        "Pour with latte art."
      ],
      "notes": "Code: C4h · Ice: None · Serve: 250 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: Dairy"
    },
    {
      "id": "drk_c4i",
      "name": "Flat White (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 15,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 150
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice.",
        "Add 150 ml cold milk.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour espresso over milk."
      ],
      "notes": "Code: C4i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: Dairy"
    },
    {
      "id": "drk_c5h",
      "name": "Latte (Hot)",
      "category": "Coffee",
      "glassware": "Latte glass",
      "garnish": "",
      "sellingPrice": 14,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 200
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Steam 200 ml milk with light foam.",
        "Pour with latte art."
      ],
      "notes": "Code: C5h · Ice: None · Serve: 250 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: Dairy"
    },
    {
      "id": "drk_c5i",
      "name": "Latte (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 15,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 180
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice.",
        "Add 180 ml cold milk.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Pour espresso over milk, serve with straw."
      ],
      "notes": "Code: C5i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: Dairy"
    },
    {
      "id": "drk_c6h",
      "name": "Cappuccino (Hot)",
      "category": "Coffee",
      "glassware": "Cappuccino cup",
      "garnish": "",
      "sellingPrice": 14,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 160
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Steam 160 ml milk with thick foam.",
        "Pour, finish with cocoa dusting if requested."
      ],
      "notes": "Code: C6h · Ice: None · Serve: 250 ml\nPrep & shelf life: Beans: use within 4 weeks of roast\nAllergens: Dairy"
    },
    {
      "id": "drk_c6i",
      "name": "Cappuccino (Iced)",
      "category": "Coffee",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 15,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 150
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice.",
        "Add 150 ml cold milk.",
        "Pull a double shot: 18 g in, ~36 g out, 25-30 sec.",
        "Top with cold milk foam."
      ],
      "notes": "Code: C6i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Milk: check use-by date\nAllergens: Dairy"
    },
    {
      "id": "drk_c-oat",
      "name": "Oat Milk Upgrade (+RM4)",
      "category": "Coffee",
      "glassware": "",
      "garnish": "",
      "sellingPrice": 4,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_oat-milk",
          "quantity": 200
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": -200
        }
      ],
      "steps": [
        "Swap fresh milk for oat milk in any milk coffee.",
        "Steam oat milk slightly cooler (55-60C) to avoid splitting.",
        "Ring up the +RM4 add-on."
      ],
      "notes": "Code: C-OAT\nPrep & shelf life: Oat milk: 7 days after opening\nAllergens: Oats"
    },
    {
      "id": "drk_t1h",
      "name": "Chamomile (Hot)",
      "category": "Tea",
      "glassware": "Teapot & cup",
      "garnish": "",
      "sellingPrice": 11,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-chamomile",
          "quantity": 1
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the teapot.",
        "Add 1 tea bag and 300 ml water at 95-100C.",
        "Steep 3-4 min (green tea 2-3 min).",
        "Serve with cup, saucer and sundries."
      ],
      "notes": "Code: T1h · Ice: None · Serve: 300 ml\nAllergens: None"
    },
    {
      "id": "drk_t1i",
      "name": "Chamomile (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "Lemon / mint (optional)",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-chamomile",
          "quantity": 2
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Steep 2 tea bags in 150 ml water at 95-100C for 4 min.",
        "Remove bags, add 15 ml simple syrup.",
        "Pour over a full glass of ice.",
        "Top with cold water if needed, serve with straw."
      ],
      "notes": "Code: T1i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Brewed tea: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_t2h",
      "name": "Peppermint (Hot)",
      "category": "Tea",
      "glassware": "Teapot & cup",
      "garnish": "",
      "sellingPrice": 11,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-peppermint",
          "quantity": 1
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the teapot.",
        "Add 1 tea bag and 300 ml water at 95-100C.",
        "Steep 3-4 min (green tea 2-3 min).",
        "Serve with cup, saucer and sundries."
      ],
      "notes": "Code: T2h · Ice: None · Serve: 300 ml\nAllergens: None"
    },
    {
      "id": "drk_t2i",
      "name": "Peppermint (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "Lemon / mint (optional)",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-peppermint",
          "quantity": 2
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Steep 2 tea bags in 150 ml water at 95-100C for 4 min.",
        "Remove bags, add 15 ml simple syrup.",
        "Pour over a full glass of ice.",
        "Top with cold water if needed, serve with straw."
      ],
      "notes": "Code: T2i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Brewed tea: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_t3h",
      "name": "Earl Grey (Hot)",
      "category": "Tea",
      "glassware": "Teapot & cup",
      "garnish": "",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-earl-grey",
          "quantity": 1
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the teapot.",
        "Add 1 tea bag and 300 ml water at 95-100C.",
        "Steep 3-4 min (green tea 2-3 min).",
        "Serve with cup, saucer and sundries."
      ],
      "notes": "Code: T3h · Ice: None · Serve: 300 ml\nAllergens: None"
    },
    {
      "id": "drk_t3i",
      "name": "Earl Grey (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "Lemon / mint (optional)",
      "sellingPrice": 13,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-earl-grey",
          "quantity": 2
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Steep 2 tea bags in 150 ml water at 95-100C for 4 min.",
        "Remove bags, add 15 ml simple syrup.",
        "Pour over a full glass of ice.",
        "Top with cold water if needed, serve with straw."
      ],
      "notes": "Code: T3i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Brewed tea: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_t4h",
      "name": "English Breakfast (Hot)",
      "category": "Tea",
      "glassware": "Teapot & cup",
      "garnish": "",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-english-breakfast",
          "quantity": 1
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the teapot.",
        "Add 1 tea bag and 300 ml water at 95-100C.",
        "Steep 3-4 min (green tea 2-3 min).",
        "Serve with cup, saucer and sundries."
      ],
      "notes": "Code: T4h · Ice: None · Serve: 300 ml\nAllergens: None"
    },
    {
      "id": "drk_t4i",
      "name": "English Breakfast (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "Lemon / mint (optional)",
      "sellingPrice": 13,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-english-breakfast",
          "quantity": 2
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Steep 2 tea bags in 150 ml water at 95-100C for 4 min.",
        "Remove bags, add 15 ml simple syrup.",
        "Pour over a full glass of ice.",
        "Top with cold water if needed, serve with straw."
      ],
      "notes": "Code: T4i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Brewed tea: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_t5h",
      "name": "Green Tea (Hot)",
      "category": "Tea",
      "glassware": "Teapot & cup",
      "garnish": "",
      "sellingPrice": 11,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-green-tea",
          "quantity": 1
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the teapot.",
        "Add 1 tea bag and 300 ml water at 80C.",
        "Steep 3-4 min (green tea 2-3 min).",
        "Serve with cup, saucer and sundries."
      ],
      "notes": "Code: T5h · Ice: None · Serve: 300 ml\nAllergens: None"
    },
    {
      "id": "drk_t5i",
      "name": "Green Tea (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "Lemon / mint (optional)",
      "sellingPrice": 12,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_tea-bag-green-tea",
          "quantity": 2
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Steep 2 tea bags in 150 ml water at 80C for 4 min.",
        "Remove bags, add 15 ml simple syrup.",
        "Pour over a full glass of ice.",
        "Top with cold water if needed, serve with straw."
      ],
      "notes": "Code: T5i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Brewed tea: 1 day chilled\nAllergens: None"
    },
    {
      "id": "drk_t6h",
      "name": "Matcha Latte (Hot)",
      "category": "Tea",
      "glassware": "Latte glass",
      "garnish": "",
      "sellingPrice": 16,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_matcha-powder-shizuoka",
          "quantity": 4
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 200
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Sift 4 g matcha into a bowl.",
        "Whisk with 30 ml water at 80C until smooth.",
        "Steam 200 ml milk.",
        "Pour milk over matcha."
      ],
      "notes": "Code: T6h · Ice: None · Serve: 250 ml\nPrep & shelf life: Matcha: keep sealed and cool\nAllergens: Dairy"
    },
    {
      "id": "drk_t6i",
      "name": "Matcha Latte (Iced)",
      "category": "Tea",
      "glassware": "Tall glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.2,
      "lines": [
        {
          "ingredientId": "ing_matcha-powder-shizuoka",
          "quantity": 4
        },
        {
          "ingredientId": "ing_fresh-milk",
          "quantity": 180
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Whisk 4 g matcha with 30 ml water at 80C.",
        "Fill glass with ice and 180 ml cold milk, add 15 ml syrup.",
        "Pour matcha over the milk.",
        "Serve with straw."
      ],
      "notes": "Code: T6i · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Matcha: keep sealed and cool\nAllergens: Dairy"
    }
  ],
  "targetCostPct": 0.3
};

/** Menu drinks taken out after the first import (bottled drinks and all alcoholic drinks), with the IDs they were imported under. */
export const REMOVED_MENU_DRINK_IDS: string[] = ["drk_tk1", "drk_tk2", "drk_tk3", "drk_tk4", "drk_tk5", "drk_tk6", "drk_tk7", "drk_ks1", "drk_ks2", "drk_ks3", "drk_ks4", "drk_ks5", "drk_ks6", "drk_km1", "drk_km2", "drk_km3", "drk_km4", "drk_km5", "drk_km6", "drk_ct1", "drk_ct2", "drk_ct3", "drk_ct4", "drk_ct5", "drk_ct6", "drk_ct7", "drk_ct8", "drk_ct9", "drk_s1", "drk_s2", "drk_b1", "drk_b1-5", "drk_b2", "drk_b3", "drk_l1g", "drk_l1b", "drk_l2g", "drk_l2b", "drk_h1g", "drk_h1b", "drk_h2g", "drk_h2b", "drk_h3g", "drk_h3b", "drk_h4g", "drk_h4b", "drk_h5g", "drk_h5b", "drk_h6g", "drk_h6b", "drk_w2", "drk_w3", "drk_w4", "drk_w5", "drk_w6", "drk_w7", "drk_w8", "drk_w9", "drk_w10", "drk_rw1", "drk_rw2", "drk_rw3", "drk_rw4", "drk_rw5", "drk_rw6", "drk_rw7", "drk_rw8", "drk_rw9", "drk_rw10"];

/** Alcohol (wine, spirits, beer and cider), the bottled-drink bottles, and ingredients only those removed drinks used. */
export const REMOVED_MENU_INGREDIENT_IDS: string[] = ["ing_absolut-vodka", "ing_albert-bichot-bourgogne-vieilles-vignes-pinot-noir", "ing_angove-long-row-chardonnay", "ing_angove-long-row-shiraz", "ing_angove-naturalis-organic-pinot-grigio", "ing_angove-wild-olive-organic-mclaren-vale-chardonnay", "ing_angove-wild-olive-organic-mclaren-vale-shiraz", "ing_bacardi-rum", "ing_bodegas-la-rosa-hereford-malbec", "ing_boocha-bentong-ginger-lemon-bottle", "ing_boocha-mango-bottle", "ing_boocha-passion-fruit-turmeric-bottle", "ing_boocha-pineapple-turmeric-bottle", "ing_boocha-pink-grapefruit-bottle", "ing_boocha-spirulina-mint-bottle", "ing_brown-sugar", "ing_cafaggio-chianti-classico-riserva-docg", "ing_camino-tequila", "ing_chalk-hill-blue-cabernet-sauvignon", "ing_coke", "ing_cranberry-juice", "ing_dixon-vineyards-chardonnay", "ing_domaines-albert-bichot-chablis", "ing_donnafugata-anthilia-bianco-doc-sicilia", "ing_donnafugata-sherazade-nero-d-avola-igp-sicilia", "ing_donnafugata-vigna-di-gabri-sicilia-doc-bianco", "ing_e-guigal-cotes-du-rhone-blanc", "ing_e-guigal-cotes-du-rhone-rouge", "ing_errazuriz-aconcagua-alto-carmenere", "ing_f-e-trimbach-gewurztraminer", "ing_f-e-trimbach-riesling-aoc-alsace", "ing_faustino-gran-reserva", "ing_garnish-cucumber-ribbon", "ing_garnish-lime-wedge", "ing_garnish-orange-slice", "ing_greenock-creek-four-cuttings-cabernet-sauvignon", "ing_heineken-bottle", "ing_hendrick-s-gin", "ing_hole-in-the-water-sauvignon-blanc", "ing_jameson-whiskey", "ing_kharaso-vodka", "ing_lime-fresh", "ing_lord-s-dry-gin", "ing_mint-leaves", "ing_monin-grenadine-syrup", "ing_orange-fresh-juiced", "ing_pharm-kefir-soda-calamansi-bottle", "ing_pharm-kefir-soda-dragonfruit-bottle", "ing_pharm-kefir-soda-ginger-bottle", "ing_pharm-kefir-soda-nutmeg-bottle", "ing_pharm-kefir-soda-passionfruit-bottle", "ing_pharm-kefir-soda-pineapple-bottle", "ing_saint-clair-pioneer-block-14-pinot-noir", "ing_saint-clair-pioneer-block-3-sauvignon-blanc", "ing_sangria-fruit-apple-orange", "ing_santa-julia-el-burro-malbec-natural", "ing_somersby-apple-cider-bottle", "ing_t-kombucha-apple-basil-bottle", "ing_t-kombucha-dragonfruit-lime-bottle", "ing_t-kombucha-ginger-lemonade-bottle", "ing_t-kombucha-honey-lime-bottle", "ing_t-kombucha-mixed-berries-bottle", "ing_t-kombucha-passionfruit-bottle", "ing_t-kombucha-plum-lime-bottle", "ing_tiger-beer-bottle", "ing_tonic-water", "ing_triple-sec", "ing_undurraga-terroir-hunter-chardonnay-limari", "ing_whipped-cream-tatua"];
