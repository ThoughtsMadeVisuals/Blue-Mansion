// Generated from costing/Drinks_SOP_Costing.xlsx (branch claude/elegant-gates-toq3w7, 18 Dec 2026).
// Ingredient prices: Mangga inventory, September 2026. House-made prep recipes are costed as one batch.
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
      "id": "ing_brown-sugar",
      "name": "Brown sugar",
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
      "id": "ing_lime-fresh",
      "name": "Lime (fresh)",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 6.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. For wedges and wheels"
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
      "id": "ing_orange-fresh-juiced",
      "name": "Orange (fresh, juiced)",
      "unit": "g",
      "packSize": 200,
      "packPrice": 1.3,
      "yieldPct": 0.4,
      "supplier": "Inventory Sep 2026",
      "notes": "Fruit. Per orange ~200 g, ~40% juice"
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
      "id": "ing_monin-grenadine-syrup",
      "name": "Monin grenadine syrup",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 30,
      "supplier": "Inventory Sep 2026",
      "notes": "Syrup. Check: 700 ml bottle"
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
      "id": "ing_cranberry-juice",
      "name": "Cranberry juice",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 11,
      "supplier": "Inventory Sep 2026",
      "notes": "Juice. Check: 1 L assumed"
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
      "id": "ing_coke",
      "name": "Coke",
      "unit": "ml",
      "packSize": 325,
      "packPrice": 2,
      "supplier": "Inventory Sep 2026",
      "notes": "Mixer. Check: 325 ml can"
    },
    {
      "id": "ing_tonic-water",
      "name": "Tonic water",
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
      "id": "ing_whipped-cream-tatua",
      "name": "Whipped cream (Tatua)",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 21.4,
      "supplier": "Inventory Sep 2026",
      "notes": "Dairy. Check: 1 L assumed"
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
      "id": "ing_bacardi-rum",
      "name": "Bacardi rum",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 165,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_camino-tequila",
      "name": "Camino tequila",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 115,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_kharaso-vodka",
      "name": "Kharaso vodka",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 76,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. House vodka. Check: 700 ml"
    },
    {
      "id": "ing_absolut-vodka",
      "name": "Absolut vodka",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 170,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_lord-s-dry-gin",
      "name": "Lord's dry gin",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 49,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. House gin. Check: 700 ml"
    },
    {
      "id": "ing_hendrick-s-gin",
      "name": "Hendrick's gin",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 258,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_jameson-whiskey",
      "name": "Jameson whiskey",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 225,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_triple-sec",
      "name": "Triple sec",
      "unit": "ml",
      "packSize": 700,
      "packPrice": 97,
      "supplier": "Inventory Sep 2026",
      "notes": "Spirits. Check: 700 ml bottle"
    },
    {
      "id": "ing_tiger-beer-bottle",
      "name": "Tiger beer (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.1,
      "supplier": "Inventory Sep 2026",
      "notes": "Beer."
    },
    {
      "id": "ing_heineken-bottle",
      "name": "Heineken (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 11.28,
      "supplier": "Inventory Sep 2026",
      "notes": "Beer."
    },
    {
      "id": "ing_somersby-apple-cider-bottle",
      "name": "Somersby apple cider (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 10.69,
      "supplier": "Inventory Sep 2026",
      "notes": "Beer."
    },
    {
      "id": "ing_t-kombucha-honey-lime-bottle",
      "name": "T-Kombucha Honey Lime (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-passionfruit-bottle",
      "name": "T-Kombucha Passionfruit (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-plum-lime-bottle",
      "name": "T-Kombucha Plum Lime (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-mixed-berries-bottle",
      "name": "T-Kombucha Mixed Berries (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-dragonfruit-lime-bottle",
      "name": "T-Kombucha Dragonfruit Lime (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-apple-basil-bottle",
      "name": "T-Kombucha Apple Basil (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_t-kombucha-ginger-lemonade-bottle",
      "name": "T-Kombucha Ginger Lemonade (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 9.5,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-pineapple-bottle",
      "name": "Pharm Kefir Soda Pineapple (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-nutmeg-bottle",
      "name": "Pharm Kefir Soda Nutmeg (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-passionfruit-bottle",
      "name": "Pharm Kefir Soda Passionfruit (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-ginger-bottle",
      "name": "Pharm Kefir Soda Ginger (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-dragonfruit-bottle",
      "name": "Pharm Kefir Soda Dragonfruit (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_pharm-kefir-soda-calamansi-bottle",
      "name": "Pharm Kefir Soda Calamansi (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 12,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-passion-fruit-turmeric-bottle",
      "name": "Boocha Passion Fruit + Turmeric (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-pineapple-turmeric-bottle",
      "name": "Boocha Pineapple + Turmeric (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-bentong-ginger-lemon-bottle",
      "name": "Boocha Bentong Ginger + Lemon (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-pink-grapefruit-bottle",
      "name": "Boocha Pink Grapefruit (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-spirulina-mint-bottle",
      "name": "Boocha Spirulina Mint (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_boocha-mango-bottle",
      "name": "Boocha Mango (bottle)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 7.7,
      "supplier": "Inventory Sep 2026",
      "notes": "Bottled drink."
    },
    {
      "id": "ing_angove-long-row-chardonnay",
      "name": "Angove Long Row Chardonnay",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 52,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_hole-in-the-water-sauvignon-blanc",
      "name": "Hole In The Water Sauvignon Blanc",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 62,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_angove-naturalis-organic-pinot-grigio",
      "name": "Angove Naturalis Organic Pinot Grigio",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 69,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_chalk-hill-blue-cabernet-sauvignon",
      "name": "Chalk Hill Blue Cabernet Sauvignon",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 50,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_bodegas-la-rosa-hereford-malbec",
      "name": "Bodegas La Rosa Hereford Malbec",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 59,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_angove-long-row-shiraz",
      "name": "Angove Long Row Shiraz",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 52,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_donnafugata-anthilia-bianco-doc-sicilia",
      "name": "Donnafugata Anthilia Bianco DOC Sicilia",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 84,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_angove-wild-olive-organic-mclaren-vale-chardonnay",
      "name": "Angove Wild Olive Organic McLaren Vale Chardonnay",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 85,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_e-guigal-cotes-du-rhone-blanc",
      "name": "E. Guigal Cotes du Rhone Blanc",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 86,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_f-e-trimbach-riesling-aoc-alsace",
      "name": "F.E. Trimbach Riesling AOC Alsace",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 92,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_saint-clair-pioneer-block-3-sauvignon-blanc",
      "name": "Saint Clair Pioneer Block 3 Sauvignon Blanc",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 95,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_f-e-trimbach-gewurztraminer",
      "name": "F.E. Trimbach Gewurztraminer",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 101,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_undurraga-terroir-hunter-chardonnay-limari",
      "name": "Undurraga Terroir Hunter Chardonnay Limari",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 104,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_domaines-albert-bichot-chablis",
      "name": "Domaines Albert Bichot Chablis",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 132,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_donnafugata-vigna-di-gabri-sicilia-doc-bianco",
      "name": "Donnafugata Vigna di Gabri Sicilia DOC Bianco",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 114,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_angove-wild-olive-organic-mclaren-vale-shiraz",
      "name": "Angove Wild Olive Organic McLaren Vale Shiraz",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 85,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_e-guigal-cotes-du-rhone-rouge",
      "name": "E. Guigal Cotes du Rhone Rouge",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 86,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_santa-julia-el-burro-malbec-natural",
      "name": "Santa Julia El Burro Malbec Natural",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 92,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_donnafugata-sherazade-nero-d-avola-igp-sicilia",
      "name": "Donnafugata Sherazade Nero d'Avola IGP Sicilia",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 94,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_saint-clair-pioneer-block-14-pinot-noir",
      "name": "Saint Clair Pioneer Block 14 Pinot Noir",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 106,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_errazuriz-aconcagua-alto-carmenere",
      "name": "Errazuriz Aconcagua Alto Carmenere",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 111,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_cafaggio-chianti-classico-riserva-docg",
      "name": "Cafaggio Chianti Classico Riserva DOCG",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 120,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_greenock-creek-four-cuttings-cabernet-sauvignon",
      "name": "Greenock Creek Four Cuttings Cabernet Sauvignon",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 122,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_albert-bichot-bourgogne-vieilles-vignes-pinot-noir",
      "name": "Albert Bichot Bourgogne Vieilles Vignes Pinot Noir",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 124,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_faustino-gran-reserva",
      "name": "Faustino Gran Reserva",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 142,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. 750 ml bottle"
    },
    {
      "id": "ing_dixon-vineyards-chardonnay",
      "name": "Dixon Vineyards Chardonnay",
      "unit": "ml",
      "packSize": 750,
      "packPrice": 50,
      "supplier": "Inventory Sep 2026",
      "notes": "Wine. Used for white sangria"
    },
    {
      "id": "ing_mint-leaves",
      "name": "Mint leaves",
      "unit": "g",
      "packSize": 1000,
      "packPrice": 8,
      "supplier": "Inventory Sep 2026",
      "notes": "Garnish."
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
      "id": "ing_garnish-lime-wedge",
      "name": "Garnish: lime wedge",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.05,
      "supplier": "Calculated",
      "notes": "Garnish. 1/8 lime"
    },
    {
      "id": "ing_garnish-orange-slice",
      "name": "Garnish: orange slice",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.2,
      "supplier": "Calculated",
      "notes": "Garnish."
    },
    {
      "id": "ing_garnish-cucumber-ribbon",
      "name": "Garnish: cucumber ribbon",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 0.2,
      "supplier": "Calculated",
      "notes": "Garnish. Japanese cucumber RM4.80 each"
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
      "id": "ing_sangria-fruit-apple-orange",
      "name": "Sangria fruit (apple & orange)",
      "unit": "pc",
      "packSize": 1,
      "packPrice": 2.9,
      "supplier": "Calculated",
      "notes": "Garnish. Per pitcher"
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
    },
    {
      "id": "ing_simple-syrup-1-1",
      "name": "Simple syrup (1:1)",
      "unit": "ml",
      "packSize": 2000,
      "packPrice": 6.4,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 1000 g Caster sugar + 1000 ml Water = 2000 ml. Method: Dissolve sugar in hot water, cool, bottle and label. Shelf life: 2 weeks, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_mangga-mixer",
      "name": "Mangga mixer",
      "unit": "ml",
      "packSize": 1000,
      "packPrice": 23.95,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 500 g Mango puree + 150 ml Lime juice (bottled) + 350 ml Simple syrup (1:1) = 1000 ml. Method: Whisk puree and lime until smooth, add syrup, whisk. Squeeze bottle, label date. Shake before use. Shelf life: 3 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_lychee-mixer",
      "name": "Lychee mixer",
      "unit": "ml",
      "packSize": 100,
      "packPrice": 1.185022,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 65 g Lychee in syrup (can) + 5 g Lemon (fresh, juiced) + 30 ml Simple syrup (1:1) = 100 ml. Method: Combine, stir well, bottle and label. Shelf life: 3 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_pineapple-mixer",
      "name": "Pineapple mixer",
      "unit": "ml",
      "packSize": 120,
      "packPrice": 2.35229,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 35 g Passion fruit puree + 30 g Pineapple (fresh, juiced) + 5 g Lemon (fresh, juiced) + 50 ml Simple syrup (1:1) = 120 ml. Method: Juice pineapple fresh, combine all, stir, bottle and label. Shelf life: 2 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_strawberry-lime-mixer",
      "name": "Strawberry lime mixer",
      "unit": "ml",
      "packSize": 115,
      "packPrice": 2.048,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 50 g Strawberry puree + 15 ml Lime juice (bottled) + 50 ml Simple syrup (1:1) = 115 ml. Method: Whisk together, bottle and label. Shelf life: 3 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_watermelon-elderflower-mixer",
      "name": "Watermelon elderflower mixer",
      "unit": "ml",
      "packSize": 950,
      "packPrice": 3.715302,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 916 g Watermelon (fresh, juiced) + 15 ml Monin elderflower syrup + 4 ml Lemon syrup + 15 ml Simple syrup (1:1) = 950 ml. Method: Juice and strain watermelon, add syrups, stir, bottle and label. Shelf life: 1 day, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_pina-colada-mixer",
      "name": "Pina colada mixer",
      "unit": "ml",
      "packSize": 135,
      "packPrice": 0.901,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 30 g Pineapple (fresh, juiced) + 50 ml RTD coconut water + 15 ml Lime juice (bottled) + 40 ml Simple syrup (1:1) = 135 ml. Method: Combine, stir, bottle and label. Shelf life: 2 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
    },
    {
      "id": "ing_limeade-combo",
      "name": "Limeade combo",
      "unit": "ml",
      "packSize": 492.5,
      "packPrice": 2.847,
      "supplier": "House-made (prep recipe)",
      "notes": "House-made batch: 180 ml Lime juice (bottled) + 300 ml Simple syrup (1:1) + 12.5 g Salt = 492.5 ml. Method: Dissolve salt in lime juice, add syrup, stir, bottle and label. Shelf life: 5 days, chilled. Batch cost uses the ingredient prices above as of Sep 2026; update this pack price if those change."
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
    },
    {
      "id": "drk_tk1",
      "name": "T-Kombucha Honey Lime",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-honey-lime-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK1 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk2",
      "name": "T-Kombucha Passionfruit",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-passionfruit-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK2 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk3",
      "name": "T-Kombucha Plum Lime",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-plum-lime-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK3 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk4",
      "name": "T-Kombucha Mixed Berries",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-mixed-berries-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK4 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk5",
      "name": "T-Kombucha Dragonfruit Lime",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-dragonfruit-lime-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK5 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk6",
      "name": "T-Kombucha Apple Basil",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-apple-basil-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK6 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_tk7",
      "name": "T-Kombucha Ginger Lemonade",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_t-kombucha-ginger-lemonade-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: TK7 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks1",
      "name": "Pharm Kefir Soda Pineapple",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-pineapple-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS1 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks2",
      "name": "Pharm Kefir Soda Nutmeg",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-nutmeg-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS2 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks3",
      "name": "Pharm Kefir Soda Passionfruit",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-passionfruit-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS3 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks4",
      "name": "Pharm Kefir Soda Ginger",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-ginger-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS4 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks5",
      "name": "Pharm Kefir Soda Dragonfruit",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-dragonfruit-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS5 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ks6",
      "name": "Pharm Kefir Soda Calamansi",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_pharm-kefir-soda-calamansi-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KS6 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km1",
      "name": "Boocha Passion Fruit + Turmeric",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-passion-fruit-turmeric-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM1 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km2",
      "name": "Boocha Pineapple + Turmeric",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-pineapple-turmeric-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM2 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km3",
      "name": "Boocha Bentong Ginger + Lemon",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-bentong-ginger-lemon-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM3 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km4",
      "name": "Boocha Pink Grapefruit",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-pink-grapefruit-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM4 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km5",
      "name": "Boocha Spirulina Mint",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-spirulina-mint-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM5 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_km6",
      "name": "Boocha Mango",
      "category": "Bottled",
      "glassware": "Bottle + glass",
      "garnish": "",
      "sellingPrice": 17,
      "targetCostPct": 0.5,
      "lines": [
        {
          "ingredientId": "ing_boocha-mango-bottle",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle from the fridge.",
        "Present the bottle and open at the table.",
        "Serve with a glass of ice."
      ],
      "notes": "Code: KM6 · Ice: Glass of ice · Serve: 330 ml\nPrep & shelf life: Keep refrigerated; check best-before\nAllergens: None"
    },
    {
      "id": "drk_ct1",
      "name": "Mojito",
      "category": "Cocktail",
      "glassware": "Highball",
      "garnish": "Mint sprig & lime wedge",
      "sellingPrice": 32,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_bacardi-rum",
          "quantity": 45
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 25
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 20
        },
        {
          "ingredientId": "ing_mint-leaves",
          "quantity": 6
        },
        {
          "ingredientId": "ing_lime-fresh",
          "quantity": 15
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 100
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "In the glass, gently press 6 g mint with 20 ml simple syrup and lime wedges.",
        "Add 25 ml lime juice and 45 ml Bacardi rum.",
        "Fill with crushed ice.",
        "Top with 100 ml soda water, churn with bar spoon.",
        "Garnish with mint sprig."
      ],
      "notes": "Code: CT1 · Ice: Crushed · Serve: 300 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct2",
      "name": "Margarita",
      "category": "Cocktail",
      "glassware": "Coupe / margarita glass",
      "garnish": "Salt rim & lime wedge",
      "sellingPrice": 32,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_camino-tequila",
          "quantity": 45
        },
        {
          "ingredientId": "ing_triple-sec",
          "quantity": 20
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 25
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 10
        },
        {
          "ingredientId": "ing_salt",
          "quantity": 2
        },
        {
          "ingredientId": "ing_garnish-lime-wedge",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Rim half the glass with salt.",
        "Shaker: 45 ml Camino tequila, 20 ml triple sec, 25 ml lime juice, 10 ml simple syrup.",
        "Fill with ice, shake hard 10 sec.",
        "Double strain into the glass.",
        "Garnish with lime wedge."
      ],
      "notes": "Code: CT2 · Ice: Shaken, served up · Serve: 150 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct3",
      "name": "Tequila Sunrise",
      "category": "Cocktail",
      "glassware": "Highball",
      "garnish": "Orange slice",
      "sellingPrice": 32,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_camino-tequila",
          "quantity": 45
        },
        {
          "ingredientId": "ing_orange-fresh-juiced",
          "quantity": 120
        },
        {
          "ingredientId": "ing_monin-grenadine-syrup",
          "quantity": 15
        },
        {
          "ingredientId": "ing_garnish-orange-slice",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 45 ml Camino tequila and 120 ml orange juice, stir.",
        "Slowly pour 15 ml grenadine down the side to sink.",
        "Garnish with orange slice."
      ],
      "notes": "Code: CT3 · Ice: Full glass · Serve: 300 ml\nPrep & shelf life: Fresh orange juice: same day\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct4",
      "name": "Cosmopolitan",
      "category": "Cocktail",
      "glassware": "Martini glass",
      "garnish": "Lime wedge / zest",
      "sellingPrice": 32,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_kharaso-vodka",
          "quantity": 45
        },
        {
          "ingredientId": "ing_triple-sec",
          "quantity": 15
        },
        {
          "ingredientId": "ing_cranberry-juice",
          "quantity": 30
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_garnish-lime-wedge",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Chill the martini glass.",
        "Shaker: 45 ml vodka, 15 ml triple sec, 30 ml cranberry, 15 ml lime juice.",
        "Shake with ice 10 sec.",
        "Double strain, garnish."
      ],
      "notes": "Code: CT4 · Ice: Shaken, served up · Serve: 150 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct5",
      "name": "Jameson Ginger & Lime",
      "category": "Cocktail",
      "glassware": "Highball",
      "garnish": "Lime wedge",
      "sellingPrice": 38,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_jameson-whiskey",
          "quantity": 45
        },
        {
          "ingredientId": "ing_ginger-ale",
          "quantity": 120
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 15
        },
        {
          "ingredientId": "ing_garnish-lime-wedge",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill highball with ice.",
        "Add 45 ml Jameson and 15 ml lime juice.",
        "Top with 120 ml ginger ale.",
        "Stir, garnish with lime wedge."
      ],
      "notes": "Code: CT5 · Ice: Full glass · Serve: 300 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct6",
      "name": "Long Island Iced Tea",
      "category": "Cocktail",
      "glassware": "Hurricane / tall glass",
      "garnish": "Lime wedge",
      "sellingPrice": 48,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_kharaso-vodka",
          "quantity": 15
        },
        {
          "ingredientId": "ing_lord-s-dry-gin",
          "quantity": 15
        },
        {
          "ingredientId": "ing_bacardi-rum",
          "quantity": 15
        },
        {
          "ingredientId": "ing_camino-tequila",
          "quantity": 15
        },
        {
          "ingredientId": "ing_triple-sec",
          "quantity": 15
        },
        {
          "ingredientId": "ing_lime-juice-bottled",
          "quantity": 25
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 15
        },
        {
          "ingredientId": "ing_coke",
          "quantity": 60
        },
        {
          "ingredientId": "ing_garnish-lime-wedge",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill glass with ice.",
        "Add 15 ml each: vodka, gin, rum, tequila, triple sec.",
        "Add 25 ml lime juice and 15 ml simple syrup, stir.",
        "Top with 60 ml Coke.",
        "Garnish with lime wedge."
      ],
      "notes": "Code: CT6 · Ice: Full glass · Serve: 350 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct7",
      "name": "Hendrick's Gin & Tonic",
      "category": "Cocktail",
      "glassware": "Balloon glass",
      "garnish": "Cucumber ribbon",
      "sellingPrice": 48,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_hendrick-s-gin",
          "quantity": 45
        },
        {
          "ingredientId": "ing_tonic-water",
          "quantity": 325
        },
        {
          "ingredientId": "ing_garnish-cucumber-ribbon",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill balloon glass with ice.",
        "Add 45 ml Hendrick's gin.",
        "Top with 1 can tonic, poured down a bar spoon.",
        "Garnish with cucumber ribbon."
      ],
      "notes": "Code: CT7 · Ice: Full glass · Serve: 350 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct8",
      "name": "Tom Collins",
      "category": "Cocktail",
      "glassware": "Collins glass",
      "garnish": "Lemon wedge",
      "sellingPrice": 32,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_lord-s-dry-gin",
          "quantity": 45
        },
        {
          "ingredientId": "ing_lemon-fresh-juiced",
          "quantity": 25
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 20
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 90
        },
        {
          "ingredientId": "ing_garnish-lime-wedge",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Shaker: 45 ml gin, 25 ml lemon juice, 20 ml simple syrup.",
        "Shake briefly with ice.",
        "Strain into Collins glass over ice.",
        "Top with 90 ml soda, garnish."
      ],
      "notes": "Code: CT8 · Ice: Full glass · Serve: 300 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_ct9",
      "name": "Irish Coffee",
      "category": "Cocktail",
      "glassware": "Irish coffee glass",
      "garnish": "Cream float",
      "sellingPrice": 38,
      "targetCostPct": 0.25,
      "lines": [
        {
          "ingredientId": "ing_jameson-whiskey",
          "quantity": 45
        },
        {
          "ingredientId": "ing_coffee-beans",
          "quantity": 18
        },
        {
          "ingredientId": "ing_brown-sugar",
          "quantity": 10
        },
        {
          "ingredientId": "ing_whipped-cream-tatua",
          "quantity": 30
        },
        {
          "ingredientId": "ing_hot-drink-sundries",
          "quantity": 1
        }
      ],
      "steps": [
        "Warm the glass with hot water, discard.",
        "Add 10 g brown sugar and 45 ml Jameson, stir to dissolve.",
        "Add a double shot topped with hot water to 2 cm from rim.",
        "Float 30 ml lightly whipped cream over a spoon."
      ],
      "notes": "Code: CT9 · Ice: None · Serve: 250 ml\nAllergens: Alcohol, dairy"
    },
    {
      "id": "drk_s1",
      "name": "Red Wine Sangria (Pitcher)",
      "category": "Sangria",
      "glassware": "1 L pitcher + 4 glasses",
      "garnish": "Apple & orange slices",
      "sellingPrice": 88,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_chalk-hill-blue-cabernet-sauvignon",
          "quantity": 750
        },
        {
          "ingredientId": "ing_triple-sec",
          "quantity": 30
        },
        {
          "ingredientId": "ing_orange-fresh-juiced",
          "quantity": 100
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 30
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 200
        },
        {
          "ingredientId": "ing_sangria-fruit-apple-orange",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill pitcher with ice and sliced apple and orange.",
        "Add 1 bottle house red, 30 ml triple sec, 100 ml orange juice, 30 ml syrup.",
        "Stir well.",
        "Top with 200 ml soda water, stir gently.",
        "Serve with wine glasses."
      ],
      "notes": "Code: S1 · Ice: Full pitcher · Serve: 1300 ml\nPrep & shelf life: Prep fruit same day\nAllergens: Alcohol"
    },
    {
      "id": "drk_s2",
      "name": "White Wine Sangria (Pitcher)",
      "category": "Sangria",
      "glassware": "1 L pitcher + 4 glasses",
      "garnish": "Apple & orange slices",
      "sellingPrice": 110,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_dixon-vineyards-chardonnay",
          "quantity": 750
        },
        {
          "ingredientId": "ing_triple-sec",
          "quantity": 30
        },
        {
          "ingredientId": "ing_orange-fresh-juiced",
          "quantity": 100
        },
        {
          "ingredientId": "ing_simple-syrup-1-1",
          "quantity": 30
        },
        {
          "ingredientId": "ing_soda-water",
          "quantity": 200
        },
        {
          "ingredientId": "ing_sangria-fruit-apple-orange",
          "quantity": 1
        },
        {
          "ingredientId": "ing_ice-cup-straw",
          "quantity": 1
        }
      ],
      "steps": [
        "Fill pitcher with ice and sliced apple and orange.",
        "Add 1 bottle white, 30 ml triple sec, 100 ml orange juice, 30 ml syrup.",
        "Stir well.",
        "Top with 200 ml soda water, stir gently.",
        "Serve with wine glasses."
      ],
      "notes": "Code: S2 · Ice: Full pitcher · Serve: 1300 ml\nPrep & shelf life: Prep fruit same day\nAllergens: Alcohol"
    },
    {
      "id": "drk_b1",
      "name": "Tiger Beer (Bottle)",
      "category": "Beer",
      "glassware": "Bottle",
      "garnish": "",
      "sellingPrice": 25,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_tiger-beer-bottle",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle (2-4C).",
        "Open at the table.",
        "Serve with a chilled glass on request."
      ],
      "notes": "Code: B1 · Serve: 325 ml\nPrep & shelf life: Rotate stock: first in, first out\nAllergens: Alcohol, gluten"
    },
    {
      "id": "drk_b1-5",
      "name": "Tiger Beer Bucket of 5",
      "category": "Beer",
      "glassware": "Bottle bucket",
      "garnish": "",
      "sellingPrice": 115,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_tiger-beer-bottle",
          "quantity": 5
        }
      ],
      "steps": [
        "Fill an ice bucket with ice.",
        "Add 5 chilled bottles.",
        "Open bottles at the table.",
        "Serve with glasses on request."
      ],
      "notes": "Code: B1-5 · Serve: 1625 ml\nPrep & shelf life: Rotate stock: first in, first out\nAllergens: Alcohol, gluten"
    },
    {
      "id": "drk_b2",
      "name": "Heineken (Bottle)",
      "category": "Beer",
      "glassware": "Bottle",
      "garnish": "",
      "sellingPrice": 29,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_heineken-bottle",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle (2-4C).",
        "Open at the table.",
        "Serve with a chilled glass on request."
      ],
      "notes": "Code: B2 · Serve: 325 ml\nPrep & shelf life: Rotate stock: first in, first out\nAllergens: Alcohol, gluten"
    },
    {
      "id": "drk_b3",
      "name": "Somersby Apple Cider (Bottle)",
      "category": "Beer",
      "glassware": "Bottle",
      "garnish": "",
      "sellingPrice": 25,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_somersby-apple-cider-bottle",
          "quantity": 1
        }
      ],
      "steps": [
        "Take a chilled bottle (2-4C).",
        "Open at the table.",
        "Serve with a chilled glass on request."
      ],
      "notes": "Code: B3 · Serve: 325 ml\nPrep & shelf life: Rotate stock: first in, first out\nAllergens: Alcohol"
    },
    {
      "id": "drk_l1g",
      "name": "Jameson Irish Whiskey (Glass, 45 ml)",
      "category": "Spirits",
      "glassware": "Rocks glass",
      "garnish": "",
      "sellingPrice": 38,
      "targetCostPct": 0.3,
      "lines": [
        {
          "ingredientId": "ing_jameson-whiskey",
          "quantity": 45
        }
      ],
      "steps": [
        "Measure 45 ml with a jigger.",
        "Serve neat or over ice as requested.",
        "Offer water or mixer on the side."
      ],
      "notes": "Code: L1g · Ice: On request · Serve: 45 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_l1b",
      "name": "Jameson Irish Whiskey (Bottle)",
      "category": "Spirits",
      "glassware": "Bottle service",
      "garnish": "",
      "sellingPrice": 500,
      "targetCostPct": 0.3,
      "lines": [
        {
          "ingredientId": "ing_jameson-whiskey",
          "quantity": 700
        }
      ],
      "steps": [
        "Present the sealed bottle.",
        "Open at the table.",
        "Serve with ice bucket, glasses and mixers (charged separately)."
      ],
      "notes": "Code: L1b · Ice: Ice bucket · Serve: 700 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_l2g",
      "name": "Hendrick's Gin (Glass, 45 ml)",
      "category": "Spirits",
      "glassware": "Rocks glass",
      "garnish": "",
      "sellingPrice": 42,
      "targetCostPct": 0.3,
      "lines": [
        {
          "ingredientId": "ing_hendrick-s-gin",
          "quantity": 45
        }
      ],
      "steps": [
        "Measure 45 ml with a jigger.",
        "Serve neat or over ice as requested.",
        "Offer water or mixer on the side."
      ],
      "notes": "Code: L2g · Ice: On request · Serve: 45 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_l2b",
      "name": "Hendrick's Gin (Bottle)",
      "category": "Spirits",
      "glassware": "Bottle service",
      "garnish": "",
      "sellingPrice": 530,
      "targetCostPct": 0.3,
      "lines": [
        {
          "ingredientId": "ing_hendrick-s-gin",
          "quantity": 700
        }
      ],
      "steps": [
        "Present the sealed bottle.",
        "Open at the table.",
        "Serve with ice bucket, glasses and mixers (charged separately)."
      ],
      "notes": "Code: L2b · Ice: Ice bucket · Serve: 700 ml\nAllergens: Alcohol"
    },
    {
      "id": "drk_h1g",
      "name": "Angove Long Row Chardonnay (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 32,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_angove-long-row-chardonnay",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H1g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h1b",
      "name": "Angove Long Row Chardonnay (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 128,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_angove-long-row-chardonnay",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H1b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h2g",
      "name": "Hole In The Water Sauvignon Blanc (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 35,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_hole-in-the-water-sauvignon-blanc",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H2g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h2b",
      "name": "Hole In The Water Sauvignon Blanc (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 160,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_hole-in-the-water-sauvignon-blanc",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H2b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h3g",
      "name": "Angove Naturalis Organic Pinot Grigio (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 38,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_angove-naturalis-organic-pinot-grigio",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H3g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h3b",
      "name": "Angove Naturalis Organic Pinot Grigio (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 180,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_angove-naturalis-organic-pinot-grigio",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H3b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h4g",
      "name": "Chalk Hill Blue Cabernet Sauvignon (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 30,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_chalk-hill-blue-cabernet-sauvignon",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H4g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h4b",
      "name": "Chalk Hill Blue Cabernet Sauvignon (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 128,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_chalk-hill-blue-cabernet-sauvignon",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H4b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h5g",
      "name": "Bodegas La Rosa Hereford Malbec (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 30,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_bodegas-la-rosa-hereford-malbec",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H5g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h5b",
      "name": "Bodegas La Rosa Hereford Malbec (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 110,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_bodegas-la-rosa-hereford-malbec",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H5b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h6g",
      "name": "Angove Long Row Shiraz (Glass)",
      "category": "Wine (glass)",
      "glassware": "Wine glass",
      "garnish": "",
      "sellingPrice": 32,
      "targetCostPct": 0.35,
      "lines": [
        {
          "ingredientId": "ing_angove-long-row-shiraz",
          "quantity": 150
        }
      ],
      "steps": [
        "Check bottle opened date (max 3 days).",
        "Pour 150 ml using the measure line.",
        "Serve white chilled (8-10C), red slightly cool (16-18C).",
        "Re-seal and refrigerate the bottle."
      ],
      "notes": "Code: H6g · Ice: None · Serve: 150 ml\nPrep & shelf life: Opened bottle: 3 days with stopper\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_h6b",
      "name": "Angove Long Row Shiraz (Bottle)",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 150,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_angove-long-row-shiraz",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: H6b · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w2",
      "name": "Donnafugata Anthilia Bianco DOC Sicilia",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 140,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_donnafugata-anthilia-bianco-doc-sicilia",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W2 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w3",
      "name": "Angove Wild Olive Organic McLaren Vale Chardonnay",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 140,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_angove-wild-olive-organic-mclaren-vale-chardonnay",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W3 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w4",
      "name": "E. Guigal Cotes du Rhone Blanc",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 145,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_e-guigal-cotes-du-rhone-blanc",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W4 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w5",
      "name": "F.E. Trimbach Riesling AOC Alsace",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 150,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_f-e-trimbach-riesling-aoc-alsace",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W5 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w6",
      "name": "Saint Clair Pioneer Block 3 Sauvignon Blanc",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 160,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_saint-clair-pioneer-block-3-sauvignon-blanc",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W6 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w7",
      "name": "F.E. Trimbach Gewurztraminer",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 170,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_f-e-trimbach-gewurztraminer",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W7 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w8",
      "name": "Undurraga Terroir Hunter Chardonnay Limari",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 178,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_undurraga-terroir-hunter-chardonnay-limari",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W8 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w9",
      "name": "Domaines Albert Bichot Chablis",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 188,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_domaines-albert-bichot-chablis",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W9 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_w10",
      "name": "Donnafugata Vigna di Gabri Sicilia DOC Bianco",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 188,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_donnafugata-vigna-di-gabri-sicilia-doc-bianco",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: W10 · Ice: Ice bucket for white · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw1",
      "name": "Angove Wild Olive Organic McLaren Vale Shiraz",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 142,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_angove-wild-olive-organic-mclaren-vale-shiraz",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW1 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw2",
      "name": "E. Guigal Cotes du Rhone Rouge",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 142,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_e-guigal-cotes-du-rhone-rouge",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW2 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw3",
      "name": "Santa Julia El Burro Malbec Natural",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 158,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_santa-julia-el-burro-malbec-natural",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW3 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw4",
      "name": "Donnafugata Sherazade Nero d'Avola IGP Sicilia",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 158,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_donnafugata-sherazade-nero-d-avola-igp-sicilia",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW4 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw5",
      "name": "Saint Clair Pioneer Block 14 Pinot Noir",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 178,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_saint-clair-pioneer-block-14-pinot-noir",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW5 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw6",
      "name": "Errazuriz Aconcagua Alto Carmenere",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 180,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_errazuriz-aconcagua-alto-carmenere",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW6 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw7",
      "name": "Cafaggio Chianti Classico Riserva DOCG",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 198,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_cafaggio-chianti-classico-riserva-docg",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW7 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw8",
      "name": "Greenock Creek Four Cuttings Cabernet Sauvignon",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 200,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_greenock-creek-four-cuttings-cabernet-sauvignon",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW8 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw9",
      "name": "Albert Bichot Bourgogne Vieilles Vignes Pinot Noir",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 208,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_albert-bichot-bourgogne-vieilles-vignes-pinot-noir",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW9 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    },
    {
      "id": "drk_rw10",
      "name": "Faustino Gran Reserva",
      "category": "Wine (bottle)",
      "glassware": "Wine glasses",
      "garnish": "",
      "sellingPrice": 208,
      "targetCostPct": 0.4,
      "lines": [
        {
          "ingredientId": "ing_faustino-gran-reserva",
          "quantity": 750
        }
      ],
      "steps": [
        "Present the label to the guest.",
        "Open at the table, pour a taste for the host.",
        "Pour for guests, then the host.",
        "White: place in ice bucket."
      ],
      "notes": "Code: RW10 · Ice: None · Serve: 750 ml\nAllergens: Alcohol, sulphites"
    }
  ],
  "targetCostPct": 0.3
};
