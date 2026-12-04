import type { Outlet } from '../types/pos';

/** Where the menu is sold: both outlets together, or one of them. */
export type SalesPointId = 'all' | 'mangga' | 'bar';

export interface SalesPoint {
  id: SalesPointId;
  name: string;
  /** POS outlets whose sales count here */
  outlets: Outlet[];
}

export const MANGGA_OUTLETS: Outlet[] = ['Mangga (Day)', 'Mangga (Dinner)', 'Mangga'];
export const BAR_OUTLETS: Outlet[] = ['Indigo Bar'];

export const SALES_POINTS: SalesPoint[] = [
  { id: 'all', name: 'Mangga + Bar', outlets: [...MANGGA_OUTLETS, ...BAR_OUTLETS] },
  { id: 'mangga', name: 'Mangga', outlets: MANGGA_OUTLETS },
  { id: 'bar', name: 'Bar', outlets: BAR_OUTLETS },
];

export const MENU_SOURCE = 'Mangga menu and Bar drinks menu photos (shared by Mangga and the Bar)';

/**
 * The Mangga menu, sold at both Mangga and the Bar. Each entry can list other
 * POS names after "|", e.g. "Mango Juice | Mango".
 */
export const MENU_ITEMS: string[] = [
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
  'Cream of Mushroom Soup | Mushroom Soup',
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
  'Jameson Irish Whiskey | Jameson | Jameson Whiskey',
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

  // ---- Bar drinks menu (grey folder) ----
  // Items already listed above (Mojito, Margarita, Tom Collins, Cosmopolitan,
  // Tequila Sunrise, Long Island Iced Tea, Irish Coffee, Hendrick's Gin, Tiger,
  // Jameson, the juices and coffees) are not repeated.
  // Blue Mansion specials
  'Kwai Feh Lemongrass',
  "Hendrick's Special | Hendricks Special",
  'Singapore Sling',
  'Midori Melon Ball',
  // Cocktails
  'Caipiroska',
  'Moscow Mule',
  'Amaretto Sour',
  'Negroni',
  'Espresso Martini',
  'Caipirinha',
  'Daiquiri',
  'Melon Aperol',
  'Whiskey Sour | Whisky Sour',
  'Old Fashioned',
  'Classic Martini | Martini',
  'Aperol Sour',
  'Piña Colada | Pina Colada',
  "Hendrick's Tonic | Hendricks Tonic",
  // Digestifs
  'White Russian',
  'Hot Toddy',
  // Spirits
  'Kahlua',
  'Malibu',
  "Bailey's Irish Cream | Baileys Irish Cream | Baileys",
  'Grand Marnier',
  'Amaretto',
  'Cointreau',
  'Camino Tequila',
  'Absolut Vodka',
  "Jack Daniel's Whiskey | Jack Daniels Whiskey | Jack Daniels",
  'Bacardi Rum | Bacardi',
  'Hennessy VSOP Cognac | Hennessy VSOP',
  // Single malts (glass or bottle)
  'Glenfiddich 12 Years | Glenfiddich 12',
  'Glenfiddich 15 Years | Glenfiddich 15',
  'The Singleton 12 Years | Singleton 12 Years | Singleton 12',
  'The Macallan Double Cask 12 Years | Macallan Double Cask 12 Years | Macallan 12',
  'Suntory Kakubin | Kakubin',
  'The Glenlivet 12 Years | Glenlivet 12 Years | Glenlivet 12',
  // Gin (glass or bottle)
  'The Botanist | Botanist',
  'Bombay Sapphire',
  'Tanqueray No 10 | Tanqueray No. 10 | Tanqueray',
  // Beers (bottle or bucket of 5)
  'Sapporo',
  'Sapporo Bucket of 5 | Sapporo Bucket',
  '1664 Kronenbourg Blanc | Kronenbourg 1664 Blanc | Kronenbourg Blanc | 1664 Blanc',
  '1664 Kronenbourg Blanc Bucket of 5 | Kronenbourg Bucket | 1664 Bucket',
  // Waters
  'Acquapura Sparkling Water | Sparkling Water',
  'Acquapura Still Water | Still Water | Mineral Water',
  // Fresh juices (Orange, Apple, Watermelon and Pineapple are listed above)
  'Lime Juice | Lime | Fresh Lime Juice',
  'Lemon Juice | Lemon | Fresh Lemon Juice',
  // Milkshakes
  'Chocolate Milkshake | Chocolate Shake',
  'Vanilla Milkshake | Vanilla Shake',
  'Peanut Butter Milkshake | Peanut Butter Shake',
  // Frappes
  'Orange Frappe',
  'Pineapple Frappe',
  'Watermelon Frappe',
  // Iced drinks
  'Mint & Lime Soda',
  'PM Tea',
  'Shirley Temple',
  'Pineapple, Ginger & Lime',
  'Iced Lemon Tea | Lemon Tea',
  'Chilled Nutmeg Juice | Nutmeg Juice',
  'Coke | Coca Cola | Coca-Cola',
  'Diet Coke | Coke Zero',
  'Sprite',
  'Tonic Water | Tonic',
  'Soda Water | Soda',
  'Ginger Ale',
  // Specialty coffees (Espresso, Cappuccino, Latte and Americano are listed above)
  'Doppio | Double Espresso',
  'Long Black',
];

// v3: one shared menu, so lists saved for separate menus before are dropped
const STORAGE_KEY = 'pos-report-menu-items-v3';

/** The menu list as edited in this browser, or null for the printed menu. */
export function loadCustomMenuItems(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const value: unknown = raw ? JSON.parse(raw) : null;
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : null;
  } catch {
    return null;
  }
}

export function saveCustomMenuItems(value: string[] | null): void {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else localStorage.removeItem(STORAGE_KEY);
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
