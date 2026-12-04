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

/**
 * The printed menus, as text lines:
 *   "# Menu name"     starts a menu; add "@bar" or "@mangga" if only that outlet sells it
 *   "## Section"      starts a section of that menu
 *   "Item | alias"    an item; other POS names for it go after "|"
 * An item printed on several menus is listed under each one and counted once.
 */
export const MENU_LINES: string[] = [
  '# All Day Dining @bar',
  '## Tea for Two',
  'Tea for Two | Tea for Two (Afternoon Tea) | Tea for Two Afternoon Tea',
  '## Snacks',
  'Cream of Mushroom Soup | Mushroom Soup',
  'Parmesan & Truffle Fries | Parmesan Truffle Fries',
  'Cucur Jagung & Tempeh Goreng',
  'Chicken & Beef Satay',
  '## Mains',
  'Hainanese Poached Chicken Rice',
  'Nasi Goreng Kampung with Chicken Satay | Nasi Goreng Kampung with Satay | Nasi Goreng Kampung',
  'Wild-Caught Snapper Fish & Chips | Wild Caught Snapper Fish & Chips',
  'Berempah Chicken Burger with Rendang Emulsion | Berempah Chicken Burger',
  'Signature Wagyu Cheeseburger',
  'Penne al Pomodoro',
  '## Dessert',
  'Classic Tiramisu (with Kahlua) | Classic Tiramisu | Tiramisu',
  'Zucchini & Olive Oil Rustic Cake',
  'Onde Onde Cake',
  'Locally Grown Warm Chocolate Decadent Cake | Warm Chocolate Decadent Cake',

  '# Mangga Menu',
  '## Tea for Two',
  'Tea for Two | Tea for Two (Afternoon Tea) | Tea for Two Afternoon Tea',
  '## Small Plates',
  'Confit Duck Leg Paté',
  'Chicken Wings Berempah',
  'Parmesan & Truffle Fries | Parmesan Truffle Fries',
  'Cucur Jagung & Tempeh Goreng',
  'Pulled Five-Spice Duck Spring Rolls',
  'Crispy Cauliflower with Hot Sauce',
  'Chicken & Beef Satay',
  '## Global Comforts',
  'Soup of the Day',
  'Caesar Salad',
  'Poached Chicken Breast (add-on) | Poached Chicken Breast | Add Poached Chicken Breast',
  'Wild-Caught Snapper Fish & Chips | Wild Caught Snapper Fish & Chips',
  'Signature Wagyu Cheeseburger',
  'Crispy Duck Leg & Sunny Side-Up Waffle',
  'Penne al Pomodoro',
  '## Conscious Plates',
  'Stewed Apple & Muesli Yoghurt Bowl',
  'Kale & Quinoa Salad Bowl',
  'Açai Berry Bircher Muesli | Acai Berry Bircher Muesli',
  'Poached Chicken, Roasted Pumpkin & Spinach',
  'Gravlax & Fig Salad',
  '## Local Favourites',
  'Hainanese Poached Chicken Rice',
  'Nasi Goreng Kampung with Chicken Satay | Nasi Goreng Kampung with Satay | Nasi Goreng Kampung',
  'Herbal Duck Leg Soup with Somen',
  'Ginseng & Chicken Porridge',
  'Berempah Chicken Burger with Rendang Emulsion | Berempah Chicken Burger',
  'Nasi Lemak Ayam Berempah',
  'Capellini Laksa Lemak',
  '## Cakes & Confections',
  'Onde Onde Cake',
  'Teh Tarik Crème Brûlée | Teh Tarik Creme Brulee',
  'Classic Tiramisu (with Kahlua) | Classic Tiramisu | Tiramisu',
  'Strawberry Entremet',
  '## Warm Indulgences',
  'Classic Scones',
  'Zucchini & Olive Oil Rustic Cake',
  'Strawberry Mochi Waffle',
  'Mango Mochi Waffle',
  'Locally Grown Warm Chocolate Decadent Cake | Warm Chocolate Decadent Cake',
  '## Beer',
  'Tiger Beer | Tiger',
  'Tiger Beer Bucket of 5 | Tiger Bucket | Tiger Beer Bucket',
  'Heineken',
  'Somersby Apple Cider | Somersby',
  '## Liqueurs',
  'Jameson Irish Whiskey | Jameson | Jameson Whiskey',
  "Hendrick's Gin | Hendricks Gin",
  '## House Wines',
  'Angove Long Row Chardonnay',
  'Hole in the Water Sauvignon Blanc',
  "Angove 'Naturalis' Organic Pinot Grigio | Angove Naturalis Pinot Grigio",
  'Chalk Hill Blue Cabernet Sauvignon',
  'Bodegas La Rosa Hereford Malbec',
  'Angove Long Row Shiraz',
  '## White Wines',
  'Donnafugata Anthilia Bianco DOC Sicilia | Donnafugata Anthilia',
  'Angove Wild Olive Organic McLaren Vale Chardonnay | Angove Wild Olive Chardonnay',
  'E. Guigal Cotes du Rhone Blanc | Guigal Cotes du Rhone Blanc',
  'F.E. Trimbach Riesling AOC Alsace | Trimbach Riesling',
  'Saint Clair Pioneer Block 3 Sauvignon Blanc',
  'F E Trimbach Gewurztraminer | Trimbach Gewurztraminer',
  'Undurraga Terroir Hunter Chardonnay Limari | Undurraga Terroir Hunter Chardonnay',
  'Domaines Albert Bichot Chablis | Albert Bichot Chablis',
  'Donnafugata Vigna di Gabri Sicilia DOC Bianco | Donnafugata Vigna di Gabri',
  '## Red Wines',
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
  '## Fresh Juices',
  'Mango Juice | Mango | Fresh Mango Juice',
  'Apple Juice | Apple | Fresh Apple Juice',
  'Orange Juice | Orange | Fresh Orange Juice',
  'Watermelon Juice | Watermelon | Fresh Watermelon Juice',
  'Pineapple Juice | Pineapple | Fresh Pineapple Juice',
  '## Refreshers',
  'Sugarcane Lime',
  'Rose & Lime with Basil Seeds',
  "Mangga's Limeade | Manggas Limeade | Mangga Limeade",
  'Coconut',
  'Sparkling Strawberry Lime',
  'Watermelon & Elderflower Cooler',
  'Virgin Piña Colada | Virgin Pina Colada | Virgin Colada | Virgin Colada Coconut',
  'Lychee Spritz',
  'Pineapple Express',
  '## The Pharm Kefir Soda',
  'Kefir Soda Pineapple | Pharm Kefir Pineapple | Kefir Pineapple',
  'Kefir Soda Nutmeg | Pharm Kefir Nutmeg | Kefir Nutmeg',
  'Kefir Soda Passionfruit | Pharm Kefir Passionfruit | Kefir Passionfruit',
  'Kefir Soda Ginger | Pharm Kefir Ginger | Kefir Ginger',
  'Kefir Soda Dragonfruit | Pharm Kefir Dragonfruit | Kefir Dragonfruit',
  'Kefir Soda Calamansi | Pharm Kefir Calamansi | Kefir Calamansi',
  '## Boocha Kombucha',
  'Boocha Passion Fruit + Turmeric | Passion Fruit Turmeric | Passion Fruit + Turmeric',
  'Boocha Pineapple + Turmeric | Pineapple Turmeric | Pineapple + Turmeric',
  'Boocha Bentong Ginger + Lemon | Bentong Ginger Lemon | Bentong Ginger + Lemon',
  'Boocha Pink Grapefruit | Pink Grapefruit',
  'Boocha Spirulina Mint | Spirulina Mint',
  'Boocha Mango | Boocha Kombucha Mango | Kombucha Mango',
  '## T Kombucha',
  'T Kombucha Honey Lime | Honey Lime',
  'T Kombucha Passionfruit | Kombucha Passionfruit',
  'T Kombucha Plum Lime | Plum Lime',
  'T Kombucha Mixed Berries | Mixed Berries',
  'T Kombucha Dragonfruit Lime | Dragonfruit Lime',
  'T Kombucha Apple Basil | Apple Basil',
  'T Kombucha Ginger Lemonade | Ginger Lemonade',
  '## Coffee',
  'Espresso',
  'Americano',
  'Piccolo Latte',
  'Flat White',
  'Latte',
  'Cappuccino',
  'Oat Milk (add-on) | Oat Milk | Add Oat Milk',
  '## Tea',
  'Chamomile | Chamomile Tea',
  'Peppermint | Peppermint Tea',
  'Earl Grey | Earl Grey Tea',
  'English Breakfast | English Breakfast Tea',
  'Green Tea',
  'Matcha Latte',
  '## Cocktails',
  'Mojito',
  'Margarita',
  'Tequila Sunrise',
  'Cosmopolitan',
  'Jameson Ginger & Lime',
  'Long Island Iced Tea',
  "Hendrick's Gin Cocktail | Hendricks Gin Cocktail",
  'Tom Collins',
  'Irish Coffee',
  '## Sangria Pitchers',
  'Red Wine Sangria',
  'White Wine Sangria',

  '# Beverage Menu @bar',
  '## Blue Mansion Specials',
  'Kwai Feh Lemongrass',
  "Hendrick's Special | Hendricks Special",
  'Singapore Sling',
  'Midori Melon Ball',
  '## Cocktails',
  'Caipiroska',
  'Moscow Mule',
  'Tom Collins',
  'Amaretto Sour',
  'Cosmopolitan',
  'Negroni',
  'Espresso Martini',
  'Long Island Iced Tea',
  'Margarita',
  'Tequila Sunrise',
  'Caipirinha',
  'Daiquiri',
  'Melon Aperol',
  'Mojito',
  'Whiskey Sour | Whisky Sour',
  'Old Fashioned',
  'Classic Martini | Martini',
  'Aperol Sour',
  'Piña Colada | Pina Colada',
  "Hendrick's Tonic | Hendricks Tonic",
  '## Digestifs',
  'White Russian',
  'Irish Coffee',
  'Hot Toddy',
  '## Spirits',
  'Kahlua',
  'Malibu',
  "Bailey's Irish Cream | Baileys Irish Cream | Baileys",
  'Grand Marnier',
  'Amaretto',
  'Cointreau',
  'Camino Tequila',
  'Absolut Vodka',
  'Jameson Irish Whiskey | Jameson | Jameson Whiskey',
  "Jack Daniel's Whiskey | Jack Daniels Whiskey | Jack Daniels",
  'Bacardi Rum | Bacardi',
  'Hennessy VSOP Cognac | Hennessy VSOP',
  '## Single Malts',
  'Glenfiddich 12 Years | Glenfiddich 12',
  'Glenfiddich 15 Years | Glenfiddich 15',
  'The Singleton 12 Years | Singleton 12 Years | Singleton 12',
  'The Macallan Double Cask 12 Years | Macallan Double Cask 12 Years | Macallan 12',
  'Suntory Kakubin | Kakubin',
  'The Glenlivet 12 Years | Glenlivet 12 Years | Glenlivet 12',
  '## Gin',
  "Hendrick's Gin | Hendricks Gin",
  'The Botanist | Botanist',
  'Bombay Sapphire',
  'Tanqueray No 10 | Tanqueray No. 10 | Tanqueray',
  '## Beers',
  'Tiger Beer | Tiger',
  'Tiger Beer Bucket of 5 | Tiger Bucket | Tiger Beer Bucket',
  'Sapporo',
  'Sapporo Bucket of 5 | Sapporo Bucket',
  '1664 Kronenbourg Blanc | Kronenbourg 1664 Blanc | Kronenbourg Blanc | 1664 Blanc',
  '1664 Kronenbourg Blanc Bucket of 5 | Kronenbourg Bucket | 1664 Bucket',
  '## Waters',
  'Acquapura Sparkling Water | Sparkling Water',
  'Acquapura Still Water | Still Water | Mineral Water',
  '## Fresh Juices',
  'Orange Juice | Orange | Fresh Orange Juice',
  'Apple Juice | Apple | Fresh Apple Juice',
  'Watermelon Juice | Watermelon | Fresh Watermelon Juice',
  'Pineapple Juice | Pineapple | Fresh Pineapple Juice',
  'Lime Juice | Lime | Fresh Lime Juice',
  'Lemon Juice | Lemon | Fresh Lemon Juice',
  '## Milkshakes',
  'Chocolate Milkshake | Chocolate Shake',
  'Vanilla Milkshake | Vanilla Shake',
  'Peanut Butter Milkshake | Peanut Butter Shake',
  '## Frappes',
  'Orange Frappe',
  'Pineapple Frappe',
  'Watermelon Frappe',
  '## Iced Drinks',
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
  '## Specialty Coffees',
  'Espresso',
  'Doppio | Double Espresso',
  'Cappuccino',
  'Latte',
  'Americano',
  'Long Black',

  '# Happy Hour @bar',
  '## 5 Beers in a Bucket',
  'Tiger Beer Bucket of 5 | Tiger Bucket | Tiger Beer Bucket | Happy Hour Tiger Bucket | HH Tiger Bucket',
  'Sapporo Bucket of 5 | Sapporo Bucket | Happy Hour Sapporo Bucket | HH Sapporo Bucket',
  '## Cocktails',
  'Margarita',
  'Mojito',
  'Tequila Sunrise',
  'Caipiroska',
  'Cosmopolitan',
  'Amaretto Sour',
  '## Wines by the Glass',
  'Changyu Riesling',
  'Longyu Selection Cabernet Sauvignon Blanc de Noir | Longyu Selection Cabernet Sauvignon',
  'Longyu Grand Reserva Cabernet Sauvignon | Longyu Grand Reserva',
  'Koya XO Brandy 10 Years | Koya XO 10 Years | Koya XO 10',
  'Koya XO Brandy 15 Years | Koya XO 15 Years | Koya XO 15',

  '# Cool Down (Complimentary) @bar',
  '## Complimentary drinks for two',
  'Kwai Feh Lemongrass | Kwafei Lemongrass | Kwai Fei Lemongrass',
  'Margarita',
  'Tequila Sunrise',
  'Cosmopolitan',
  'Mojito',
  'Caipiroska',
  'Amaretto Sour',
];

/** The menu that lists the complimentary welcome drinks. */
export const COMPLIMENTARY_MENU = 'Cool Down (Complimentary)';

/** Happy hour: 5pm to 7pm, i.e. orders in the 17:00 and 18:00 hours. */
export const HAPPY_HOUR = { start: 17, end: 19, label: '5pm – 7pm' } as const;

export type TimeSlotId = 'all' | 'happy' | 'other';

export const TIME_SLOTS: { id: TimeSlotId; name: string }[] = [
  { id: 'all', name: 'All day' },
  { id: 'happy', name: `Happy hour ${HAPPY_HOUR.label}` },
  { id: 'other', name: 'Outside happy hour' },
];

export function isHappyHour(hour: number | null): boolean {
  return hour !== null && hour >= HAPPY_HOUR.start && hour < HAPPY_HOUR.end;
}

/** Whether an order hour falls in the chosen time slot (unknown hours only count for All day). */
export function inTimeSlot(hour: number | null, slot: TimeSlotId): boolean {
  if (slot === 'all') return true;
  if (hour === null) return false;
  return slot === 'happy' ? isHappyHour(hour) : !isHappyHour(hour);
}

/** Where an item is printed. */
export interface MenuPlacement {
  menu: string;
  section: string;
  /** Position in the menu text, for printed order */
  order: number;
}

/** One sellable item, merged across every menu it is printed on. */
export interface MenuEntry {
  /** Display name: the first name of its first listing */
  name: string;
  /** Every name it can have on the POS (display name included) */
  names: string[];
  placements: MenuPlacement[];
}

export interface ParsedMenu {
  /** Menu names in printed order */
  menus: string[];
  /** Outlets that sell each menu (both Mangga and the Bar unless marked @bar / @mangga) */
  outlets: Record<string, Outlet[]>;
  /** Sections of each menu in printed order */
  sections: Record<string, string[]>;
  entries: MenuEntry[];
}

/** Display name and other POS names of a menu line ("Name | alias | alias"). */
export function menuItemNames(entry: string): string[] {
  return entry.split('|').map((part) => part.trim()).filter(Boolean);
}

const DEFAULT_MENU = 'My Menu';
const DEFAULT_SECTION = 'Items';

/**
 * Read menu lines ("# Menu", "## Section", "Item | alias") into items.
 * Lines that share any name, on the same or different menus, are one item.
 */
export function parseMenu(lines: string[]): ParsedMenu {
  const menus: string[] = [];
  const outlets: Record<string, Outlet[]> = {};
  const sections: Record<string, string[]> = {};
  const entries: MenuEntry[] = [];
  const byKey = new Map<string, MenuEntry>();
  let menu = '';
  let section = '';

  const useMenu = (header: string) => {
    const scope = /\s@(bar|mangga)\s*$/i.exec(header);
    menu = scope ? header.slice(0, scope.index).trim() : header;
    section = '';
    if (!sections[menu]) {
      menus.push(menu);
      sections[menu] = [];
      outlets[menu] = !scope
        ? [...MANGGA_OUTLETS, ...BAR_OUTLETS]
        : scope[1].toLowerCase() === 'bar'
          ? BAR_OUTLETS
          : MANGGA_OUTLETS;
    }
  };
  const useSection = (name: string) => {
    if (!menu) useMenu(DEFAULT_MENU);
    section = name;
    if (!sections[menu].includes(section)) sections[menu].push(section);
  };

  for (const [index, raw] of lines.entries()) {
    const line = raw.trim();
    if (!line) continue;
    const header = /^(#{1,2})\s*(.+)$/.exec(line);
    if (header) {
      if (header[1] === '#') useMenu(header[2].trim());
      else useSection(header[2].trim());
      continue;
    }
    const names = menuItemNames(line.replace(/^(?:[-•*]|\d+[.)])\s+/, ''));
    const keys = names.map(normalizeItemName).filter(Boolean);
    if (keys.length === 0) continue;
    if (!section) useSection(DEFAULT_SECTION);

    let entry = keys.map((k) => byKey.get(k)).find(Boolean);
    if (!entry) {
      entry = { name: names[0], names: [], placements: [] };
      entries.push(entry);
    }
    for (const n of names) {
      const k = normalizeItemName(n);
      if (!k) continue;
      if (!byKey.has(k)) byKey.set(k, entry);
      if (!entry.names.includes(n)) entry.names.push(n);
    }
    if (!entry.placements.some((p) => p.menu === menu && p.section === section)) {
      entry.placements.push({ menu, section, order: index });
    }
  }
  return { menus, outlets, sections, entries };
}

/** Outlets whose sales count for an item: every outlet that sells a menu it is on. */
export function entryOutlets(parsed: ParsedMenu, entry: MenuEntry): Outlet[] {
  const set = new Set<Outlet>();
  for (const p of entry.placements) for (const o of parsed.outlets[p.menu] ?? []) set.add(o);
  return Array.from(set);
}

/** True when a menu is sold at the Bar only. */
export function isBarOnlyMenu(parsed: ParsedMenu, menu: string): boolean {
  const o = parsed.outlets[menu] ?? [];
  return o.length > 0 && o.every((x) => BAR_OUTLETS.includes(x));
}

/** Items printed on one menu, in printed order. */
export function entriesOnMenu(parsed: ParsedMenu, menu: string): MenuEntry[] {
  const orderOn = (e: MenuEntry) => e.placements.find((p) => p.menu === menu)?.order ?? Infinity;
  return parsed.entries.filter((e) => orderOn(e) !== Infinity).sort((a, b) => orderOn(a) - orderOn(b));
}

/** Clean up pasted menu text: trims lines and drops blank ones. */
export function parseMenuText(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) =>
      /^#/.test(line)
        ? line
        : menuItemNames(line.replace(/^(?:[-•*]|\d+[.)])\s+/, '')).join(' | ')
    )
    .filter(Boolean);
}

// v4: menus carry "# Menu" and "## Section" headers; older saved lists are dropped
const STORAGE_KEY = 'pos-report-menu-lines-v4';

/** The menu text as edited in this browser, or null for the printed menus. */
export function loadCustomMenuLines(): string[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const value: unknown = raw ? JSON.parse(raw) : null;
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : null;
  } catch {
    return null;
  }
}

export function saveCustomMenuLines(value: string[] | null): void {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage full or unavailable: the list still works for this visit
  }
}

/** Words that only mark a serving variant, e.g. "Latte (Iced)" or "Chardonnay - Glass". */
const VARIANT_WORDS = new Set([
  'hot', 'iced', 'ice', 'cold', 'glass', 'gls', 'bottle', 'btl', 'bt', 'carafe', 'pitcher',
  'regular', 'reg', 'large', 'lg', 'small', 'sm',
]);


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
