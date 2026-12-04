import type { Outlet } from '../types/pos';

export type MenuId = 'mangga' | 'bar';

export interface MenuDefinition {
  id: MenuId;
  name: string;
  /** Which printed menu the list was taken from */
  source: string;
  /** POS outlets whose sales count toward this menu */
  outlets: Outlet[];
  /**
   * Menu items as printed, one entry per item. An entry can list other POS
   * names after "|", e.g. "Mango Juice | Mango". Empty = list every item the
   * POS sold at the outlets above.
   */
  items: string[];
}

/** Mangga menu pages (small plates, mains, desserts, wine & beer, drinks). */
const MANGGA_ITEMS: string[] = [
  // Tea for Two
  'Tea for Two | Tea for Two (Afternoon Tea) | Tea for Two Afternoon Tea',
  // Small plates
  'Confit Duck Leg Paté',
  'Chicken Wings Berempah',
  'Parmesan Truffle Fries | Parmesan & Truffle Fries',
  'Cucur Jagung & Tempeh Goreng',
  'Pulled Five-Spice Duck Spring Rolls',
  'Crispy Cauliflower with Hot Sauce',
  'Chicken & Beef Satay',
  // Global comforts
  'Soup of the Day',
  'Caesar Salad',
  'Poached Chicken Breast (add-on) | Poached Chicken Breast | Add Poached Chicken Breast',
  'Wild-Caught Snapper Fish & Chips | Wild Caught Snapper Fish & Chips',
  'Signature Wagyu Cheeseburger',
  'Crispy Duck Leg & Sunny Side-Up Waffle',
  'Penne al Pomodoro',
  // Conscious plates
  'Stewed Apple & Muesli Yoghurt Bowl',
  'Kale & Quinoa Salad Bowl',
  'Açai Berry Bircher Muesli | Acai Berry Bircher Muesli',
  'Poached Chicken, Roasted Pumpkin & Spinach',
  'Gravlax & Fig Salad',
  // Local favourites
  'Hainanese Poached Chicken Rice',
  'Nasi Goreng Kampung with Satay | Nasi Goreng Kampung with Chicken Satay | Nasi Goreng Kampung',
  'Herbal Duck Leg Soup with Somen',
  'Ginseng & Chicken Porridge',
  'Berempah Chicken Burger with Rendang Emulsion | Berempah Chicken Burger',
  'Nasi Lemak Ayam Berempah',
  'Capellini Laksa Lemak',
  // Cakes & confections
  'Onde Onde Cake',
  'Teh Tarik Crème Brûlée | Teh Tarik Creme Brulee',
  'Classic Tiramisu (with Kahlua) | Classic Tiramisu | Tiramisu',
  'Strawberry Entremet',
  // Warm indulgences
  'Classic Scones',
  'Zucchini & Olive Oil Rustic Cake',
  'Strawberry Mochi Waffle',
  'Mango Mochi Waffle',
  'Locally Grown Warm Chocolate Decadent Cake | Warm Chocolate Decadent Cake',
  // Beer
  'Tiger Beer | Tiger',
  'Tiger Beer Bucket of 5 | Tiger Bucket | Tiger Beer Bucket',
  'Heineken',
  'Somersby Apple Cider | Somersby',
  // Liqueurs
  'Jameson Irish Whiskey | Jameson',
  "Hendrick's Gin | Hendricks Gin",
  // House wines (glass or bottle)
  'Angove Long Row Chardonnay',
  'Hole in the Water Sauvignon Blanc',
  "Angove 'Naturalis' Organic Pinot Grigio | Angove Naturalis Pinot Grigio",
  'Chalk Hill Blue Cabernet Sauvignon',
  'Bodegas La Rosa Hereford Malbec',
  'Angove Long Row Shiraz',
  // White wines (W1 Moscato is crossed out on the menu)
  'Donnafugata Anthilia Bianco DOC Sicilia | Donnafugata Anthilia',
  'Angove Wild Olive Organic McLaren Vale Chardonnay | Angove Wild Olive Chardonnay',
  'E. Guigal Cotes du Rhone Blanc | Guigal Cotes du Rhone Blanc',
  'F.E. Trimbach Riesling AOC Alsace | Trimbach Riesling',
  'Saint Clair Pioneer Block 3 Sauvignon Blanc',
  'F E Trimbach Gewurztraminer | Trimbach Gewurztraminer',
  'Undurraga Terroir Hunter Chardonnay Limari | Undurraga Terroir Hunter Chardonnay',
  'Domaines Albert Bichot Chablis | Albert Bichot Chablis',
  'Donnafugata Vigna di Gabri Sicilia DOC Bianco | Donnafugata Vigna di Gabri',
  // Red wines
  'Angove Wild Olive Organic McLaren Vale Shiraz | Angove Wild Olive Organic Mclren Vale Shiraz | Angove Wild Olive Shiraz',
  'E. Guigal Cotes du Rhone Rouge | Guigal Cotes du Rhone Rouge',
  'Santa Julia El Burro Malbec Natural | Santa Julie El Burro Malbec Natural',
  "Donnafugata Sherazade Nero d'Avola IGP Sicilia | Donnafugata Sherazade",
  'Saint Clair Pioneer Block 14 Pinot Noir',
  'Errazuriz Aconcagua Alto Carmenere',
  'Cafaggio Chianti Classico Riserva DOCG | Cafaggio Chianti Classico Riserva',
  'Greenock Creek Four Cuttings Cabernet Sauvignon | Greenock Creek Four Cuttings Carbernet Sauvignon',
  'Albert Bichot Bourgogne Vieilles Vignes de Pinot Noir',
  'Faustino V Reserva',
  // Fresh juices
  'Mango Juice | Mango | Fresh Mango Juice',
  'Apple Juice | Apple | Fresh Apple Juice',
  'Orange Juice | Orange | Fresh Orange Juice',
  'Watermelon Juice | Watermelon | Fresh Watermelon Juice',
  'Pineapple Juice | Pineapple | Fresh Pineapple Juice',
  // Refreshers
  'Sugarcane Lime',
  'Rose & Lime with Basil Seeds',
  "Mangga's Limeade | Manggas Limeade | Mangga Limeade",
  'Coconut',
  'Sparkling Strawberry Lime',
  'Watermelon & Elderflower Cooler',
  'Virgin Piña Colada | Virgin Pina Colada | Virgin Colada | Virgin Colada Coconut',
  'Lychee Spritz',
  'Pineapple Express',
  // The Pharm kefir soda
  'Kefir Soda Pineapple | Pharm Kefir Pineapple | Kefir Pineapple',
  'Kefir Soda Nutmeg | Pharm Kefir Nutmeg | Kefir Nutmeg',
  'Kefir Soda Passionfruit | Pharm Kefir Passionfruit | Kefir Passionfruit',
  'Kefir Soda Ginger | Pharm Kefir Ginger | Kefir Ginger',
  'Kefir Soda Dragonfruit | Pharm Kefir Dragonfruit | Kefir Dragonfruit',
  'Kefir Soda Calamansi | Pharm Kefir Calamansi | Kefir Calamansi',
  // Boocha kombucha
  'Boocha Passion Fruit + Turmeric | Passion Fruit Turmeric | Passion Fruit + Turmeric',
  'Boocha Pineapple + Turmeric | Pineapple Turmeric | Pineapple + Turmeric',
  'Boocha Bentong Ginger + Lemon | Bentong Ginger Lemon | Bentong Ginger + Lemon',
  'Boocha Pink Grapefruit | Pink Grapefruit',
  'Boocha Spirulina Mint | Spirulina Mint',
  'Boocha Mango | Boocha Kombucha Mango | Kombucha Mango',
  // T Kombucha
  'T Kombucha Honey Lime | Honey Lime',
  'T Kombucha Passionfruit | Kombucha Passionfruit',
  'T Kombucha Plum Lime | Plum Lime',
  'T Kombucha Mixed Berries | Mixed Berries',
  'T Kombucha Dragonfruit Lime | Dragonfruit Lime',
  'T Kombucha Apple Basil | Apple Basil',
  'T Kombucha Ginger Lemonade | Ginger Lemonade',
  // Coffee (hot or iced)
  'Espresso',
  'Americano',
  'Piccolo Latte',
  'Flat White',
  'Latte',
  'Cappuccino',
  'Oat Milk (add-on) | Oat Milk | Add Oat Milk',
  // Tea (hot or iced)
  'Chamomile | Chamomile Tea',
  'Peppermint | Peppermint Tea',
  'Earl Grey | Earl Grey Tea',
  'English Breakfast | English Breakfast Tea',
  'Green Tea',
  'Matcha Latte',
  // Cocktails
  'Mojito',
  'Margarita',
  'Tequila Sunrise',
  'Cosmopolitan',
  'Jameson Ginger & Lime',
  'Long Island Iced Tea',
  "Hendrick's Gin Cocktail | Hendricks Gin Cocktail",
  'Tom Collins',
  'Irish Coffee',
  // Sangria pitchers
  'Red Wine Sangria',
  'White Wine Sangria',
];

/** All Day Dining menu (served daily 11am - 5pm). */
const BAR_ITEMS: string[] = [
  'Tea for Two | Tea for Two (Afternoon Tea) | Tea for Two Afternoon Tea',
  // Snacks
  'Cream of Mushroom Soup | Mushroom Soup',
  'Parmesan & Truffle Fries | Parmesan Truffle Fries',
  'Cucur Jagung & Tempeh Goreng',
  'Chicken & Beef Satay',
  // Mains
  'Hainanese Poached Chicken Rice',
  'Nasi Goreng Kampung with Chicken Satay | Nasi Goreng Kampung with Satay | Nasi Goreng Kampung',
  'Wild Caught Snapper Fish & Chips | Wild-Caught Snapper Fish & Chips',
  'Berempah Chicken Burger with Rendang Emulsion | Berempah Chicken Burger',
  'Signature Wagyu Cheeseburger',
  'Penne al Pomodoro',
  // Dessert
  'Classic Tiramisu (with Kahlua) | Classic Tiramisu | Tiramisu',
  'Zucchini & Olive Oil Rustic Cake',
  'Onde Onde Cake',
  'Locally Grown Warm Chocolate Decadent Cake | Warm Chocolate Decadent Cake',
];

export const MENUS: MenuDefinition[] = [
  {
    id: 'mangga',
    name: 'Mangga Menu',
    source: 'Mangga menu photos (food, wine & beer, drinks)',
    outlets: ['Mangga (Day)', 'Mangga (Dinner)', 'Mangga'],
    items: MANGGA_ITEMS,
  },
  {
    id: 'bar',
    name: 'Bar Menu',
    source: 'All Day Dining menu photo (11am - 5pm)',
    outlets: ['Indigo Bar'],
    items: BAR_ITEMS,
  },
];

// v2: the printed menus became the defaults, so lists saved before are dropped
const STORAGE_KEY = 'pos-report-menu-items-v2';

/** Menu item lists edited in the app, keyed by menu id. */
export function loadCustomMenuItems(): Partial<Record<MenuId, string[]>> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<Record<MenuId, string[]>>) : {};
  } catch {
    return {};
  }
}

export function saveCustomMenuItems(value: Partial<Record<MenuId, string[]>>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage full or unavailable: the list still works for this visit
  }
}

/** Turn pasted text (one item per line) into a clean, de-duplicated list. */
export function parseMenuText(text: string): string[] {
  const seen = new Set<string>();
  const items: string[] = [];
  for (const line of text.split(/\r?\n/)) {
    const name = line
      .replace(/^[\s\-•*\d.)]+/, '')
      .split('|')
      .map((part) => part.trim())
      .filter(Boolean)
      .join(' | ');
    if (!name) continue;
    const key = normalizeItemName(menuItemNames(name)[0]);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    items.push(name);
  }
  return items;
}

/** Words that only mark a serving variant, e.g. "Latte (Iced)" or "Chardonnay - Glass". */
const VARIANT_WORDS = new Set([
  'hot', 'iced', 'ice', 'cold', 'glass', 'gls', 'bottle', 'btl', 'bt', 'carafe', 'pitcher',
  'regular', 'reg', 'large', 'lg', 'small', 'sm',
]);

/** Display name and other POS names of a menu entry ("Name | alias | alias"). */
export function menuItemNames(entry: string): string[] {
  return entry.split('|').map((part) => part.trim()).filter(Boolean);
}

/** Loose key for the search box: ignores case, spaces and punctuation. */
export function searchKey(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * Key used to match a menu name to a POS item name: ignores capitals, accents,
 * spaces, punctuation, leading POS codes such as "[J4]" or "(TBM)", and
 * serving words such as Hot, Iced, Glass or Bottle.
 */
export function normalizeItemName(name: string): string {
  const words = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/^(\s*(\[[^\]]*\]|\([^)]*\)))+/, '')
    .replace(/&/g, ' and ')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const kept = words.filter((w) => !VARIANT_WORDS.has(w));
  return (kept.length > 0 ? kept : words).join('');
}
