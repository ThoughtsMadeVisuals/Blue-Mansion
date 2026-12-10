import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, Clock, ListChecks, Pencil, Search, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { FilterState, ParsedDataset } from '../types/pos';
import {
  MENU_LINES,
  HAPPY_HOUR,
  SALES_POINTS,
  TIME_SLOTS,
  isHappyHour,
  type MenuPlacement,
  type TimeSlotId,
  type SalesPointId,
  loadCustomMenuLines,
  parseMenu,
  parseMenuText,
  saveCustomMenuLines,
  searchKey,
} from '../utils/menus';
import { computeMenuSales, type MenuItemSales, type MenuSalesResult } from '../utils/menuSales';
import { formatInt, formatRM } from '../utils/formatters';
import { menuCostFigures, summarizeCosting, type CostResolver } from '../utils/costing';
import { CostInput, costPctTone, signTone } from './CostingPanel';

interface MenuItemsTabProps {
  dataset: ParsedDataset;
  filters: FilterState;
  /** Cost per item sold: typed-in costs, then the stock list */
  resolve: CostResolver;
  targetCostPct: number;
  /** Save one unit cost under each of the given item names (or clear it) */
  onChangeCost: (names: string[], cost: number | null) => void;
}

/** Costing columns for the item list; null when costing is hidden. */
interface CostingView {
  figures: (r: MenuItemSales) => ReturnType<typeof menuCostFigures>;
  onChange: (r: MenuItemSales, cost: number | null) => void;
  target: number;
}

const MANGGA_COLOR = '#059669';
const BAR_COLOR = '#4f46e5';
const POINT_COLOR: Record<SalesPointId, string> = { all: '#334155', mangga: MANGGA_COLOR, bar: BAR_COLOR };

/** The same item's sales at Mangga and at the Bar, for the side-by-side view. */
interface Split {
  mangga?: MenuItemSales;
  bar?: MenuItemSales;
}

export const MenuItemsTab: React.FC<MenuItemsTabProps> = ({ dataset, filters, resolve, targetCostPct, onChangeCost }) => {
  const [pointId, setPointId] = useState<SalesPointId>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [custom, setCustom] = useState<string[] | null>(() => loadCustomMenuLines());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  /** Which printed menu to show; 'all' = every menu */
  const [menuName, setMenuName] = useState<string>('all');
  const [view, setView] = useState<'sections' | 'top'>('sections');
  const [timeSlot, setTimeSlot] = useState<TimeSlotId>('all');
  const [showCosting, setShowCosting] = useState(false);

  const menuLines = custom ?? MENU_LINES;
  const parsed = useMemo(() => parseMenu(menuLines), [menuLines]);
  const menuItems = useMemo(() => parsed.entries.map((e) => e.names.join(' | ')), [parsed]);
  const placementsOf = useMemo(
    () => new Map(parsed.entries.map((e) => [e.name, e.placements] as const)),
    [parsed]
  );
  const activeMenu = menuName !== 'all' && parsed.menus.includes(menuName) ? menuName : 'all';
  const onActiveMenu = (r: MenuItemSales) =>
    activeMenu === 'all' || (placementsOf.get(r.name) ?? []).some((p) => p.menu === activeMenu);
  const point = SALES_POINTS.find((p) => p.id === pointId)!;
  const color = POINT_COLOR[pointId];
  const showSplit = pointId === 'all';

  const results = useMemo(() => {
    const out = {} as Record<SalesPointId, MenuSalesResult>;
    for (const p of SALES_POINTS) out[p.id] = computeMenuSales(dataset, filters, p.outlets, menuItems, timeSlot);
    return out;
  }, [dataset, filters, menuItems, timeSlot]);
  const result = results[pointId];

  const splitOf = useMemo(() => {
    const index = (r: MenuSalesResult) =>
      new Map([...r.items, ...r.offMenu].map((row) => [row.name, row] as const));
    const m = index(results.mangga);
    const b = index(results.bar);
    return (name: string): Split => ({ mangga: m.get(name), bar: b.get(name) });
  }, [results]);

  const q = searchKey(query);
  const matches = (r: MenuItemSales) =>
    !q || searchKey(r.name).includes(q) || r.posNames.some((n) => searchKey(n).includes(q));
  const menuRows = result.items.filter(onActiveMenu);
  const visible = menuRows.filter(matches);
  // Items sold that are on no menu only make sense in the all-menus view
  const visibleOffMenu = activeMenu === 'all' ? result.offMenu.filter(matches) : [];

  const sum = (rows: MenuItemSales[], pick: (r: MenuItemSales) => number) =>
    rows.reduce((acc, r) => acc + pick(r), 0);
  const totals = {
    qty: sum(menuRows, (r) => r.qty),
    sales: sum(menuRows, (r) => r.sales),
    mangga: sum(menuRows, (r) => splitOf(r.name).mangga?.qty ?? 0),
    bar: sum(menuRows, (r) => splitOf(r.name).bar?.qty ?? 0),
  };

  const figures = (r: MenuItemSales) => menuCostFigures(r, resolve);
  const costing: CostingView | null = showCosting
    ? {
        figures,
        // Saved under the menu name and every POS name, so the report's costing list finds it too
        onChange: (r, cost) => onChangeCost(Array.from(new Set([r.name, ...r.posNames])), cost),
        target: targetCostPct,
      }
    : null;
  const costSummary = summarizeCosting(showCosting ? menuRows.map(figures) : []);

  // Menu > section > items (an item printed on several menus shows under each)
  const groups = (activeMenu === 'all' ? parsed.menus : [activeMenu]).map((menu) => ({
    menu,
    sections: parsed.sections[menu]
      .map((section) => ({
        section,
        rows: visible.filter((r) =>
          (placementsOf.get(r.name) ?? []).some((p) => p.menu === menu && p.section === section)
        ),
      }))
      .filter((g) => g.rows.length > 0),
  })).filter((g) => g.sections.length > 0);

  // Show the chosen item, or else the best seller among the search matches
  const detail =
    [...result.items, ...result.offMenu].find((r) => r.name === selected && matches(r)) ??
    (q ? (visible[0] ?? visibleOffMenu[0]) : undefined) ??
    null;

  const startEditing = () => {
    setDraft(menuLines.join('\n'));
    setEditing(true);
  };

  const saveDraft = () => {
    const lines = parseMenuText(draft);
    setCustom(lines);
    saveCustomMenuLines(lines);
    setEditing(false);
    setSelected(null);
  };

  const restorePrinted = () => {
    if (!window.confirm('Replace your edited list with the printed menus?')) return;
    setCustom(null);
    saveCustomMenuLines(null);
    setEditing(false);
    setSelected(null);
  };

  const period =
    filters.dateFrom || filters.dateTo
      ? `${filters.dateFrom || 'start'} to ${filters.dateTo || 'end'}`
      : 'All dates loaded';
  const columns = (showSplit ? 5 : 3) + (showCosting ? 6 : 0);

  return (
    <section className="space-y-4">
      {/* Where it was sold + summary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="Sold at">
          {SALES_POINTS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={pointId === p.id}
              onClick={() => setPointId(p.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer ${
                pointId === p.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-amber-50 p-1 ring-1 ring-amber-100" role="group" aria-label="Time of day">
          {TIME_SLOTS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={timeSlot === t.id}
              onClick={() => setTimeSlot(t.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer ${
                timeSlot === t.id ? 'bg-white text-amber-900 shadow-sm' : 'text-amber-800/80'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">{period}</span>
          {showSplit && (
            <>
              <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
                Mangga: <strong style={{ color: MANGGA_COLOR }}>{formatInt(totals.mangga)}</strong>
              </span>
              <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
                Bar: <strong style={{ color: BAR_COLOR }}>{formatInt(totals.bar)}</strong>
              </span>
            </>
          )}
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Items sold: <strong className="text-slate-900">{formatInt(totals.qty)}</strong>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Sales: <strong className="text-slate-900">{formatRM(totals.sales)}</strong>
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        All menus are sold at both Mangga and the Bar. Counting sales at {point.outlets.join(', ')}
        {timeSlot === 'happy' ? ', ordered 5pm – 7pm' : timeSlot === 'other' ? ', ordered outside 5pm – 7pm' : ''}. Uses the
        date range above; the outlet, type and search filters above do not apply here. Refunds reduce the counts;
        cancelled and draft orders are left out.
      </p>

      {timeSlot !== 'all' && !dataset.capabilities.hasHourly && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">
          The loaded files have no order times, so happy hour sales cannot be picked out. Upload an Odoo POS Orders
          .xlsx or .csv export that includes the order Date.
        </p>
      )}

      {/* Menu list editor */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <ListChecks className="h-4 w-4 text-slate-500" />
            {menuItems.length > 0 ? (
              <span>
                <strong>{menuItems.length}</strong> items on {parsed.menus.length} menus
                <span className="text-slate-500">
                  {' '}
                  · {custom ? 'edited in this browser' : 'from your menu photos'}
                </span>
              </span>
            ) : (
              <span>
                The menu list is empty, so every item sold is shown. Add the menu items to also see which ones sold
                nothing.
              </span>
            )}
          </div>
          {!editing && (
            <button
              type="button"
              onClick={startEditing}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
              {menuItems.length > 0 ? 'Edit menu list' : 'Add menu items'}
            </button>
          )}
        </div>
        {editing && (
          <div className="mt-3 space-y-2">
            <label htmlFor="menu-draft" className="block text-xs text-slate-600">
              Start a menu with "# Menu name" and a section with "## Section", then one item per line. If the POS spells an item differently, add its POS name after a | (e.g. Mango Juice | Mango). An item listed on several menus is counted once. Matching ignores capitals, punctuation, POS codes like [J4] or (TBM), and words like Hot, Iced, Glass and Bottle.
            </label>
            <textarea
              id="menu-draft"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={16}
              className="w-full rounded-lg border border-slate-300 p-2 font-mono text-xs focus:border-indigo-500 focus:outline-none"
              placeholder={'# All Day Dining\n## Mains\nNasi Lemak Ayam Berempah\n# Beverage Menu\n## Fresh Juices\nMango Juice | Mango'}
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={saveDraft}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 cursor-pointer"
              >
                Save list
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              {custom && (
                <button
                  type="button"
                  onClick={restorePrinted}
                  className="ml-auto rounded-lg px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Restore printed menu
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Which menu + how to list it */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="Menu">
          <BookOpen className="ml-2 mr-1 h-4 w-4 text-slate-500" aria-hidden="true" />
          {['all', ...parsed.menus].map((m) => {
            const count =
              m === 'all'
                ? parsed.entries.length
                : parsed.entries.filter((e) => e.placements.some((p) => p.menu === m)).length;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={activeMenu === m}
                onClick={() => {
                  setMenuName(m);
                  setSelected(null);
                }}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer ${
                  activeMenu === m ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {m === 'all' ? 'All menus' : m}
                <span className="ml-1.5 text-xs text-slate-400">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 text-xs" role="group" aria-label="List order">
          {(
            [
              ['sections', 'By menu section'],
              ['top', 'Most sold first'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                view === key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={showCosting}
            onClick={() => setShowCosting((v) => !v)}
            className={`ml-1 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
              showCosting ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600'
            }`}
          >
            <Calculator className="h-3.5 w-3.5" />
            Costing
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(null);
          }}
          placeholder={activeMenu === 'all' ? 'Search all menus…' : `Search the ${activeMenu}…`}
          aria-label="Search menu items"
          className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-sm focus:border-indigo-500 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {showCosting && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 text-xs text-slate-600">
          <span>
            Selling price = average charged per item (sales ÷ qty). Blue costs come from the imported stock list
            (hover for how); type a cost to replace one. Costs are shared with the costing list on the Report tab,
            where you can import the stock list.
          </span>
          <span className="ml-auto rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-200">
            Total cost: <strong className="text-slate-900">{formatRM(costSummary.totalCost)}</strong>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-200">
            Gross profit: <strong className="text-slate-900">{formatRM(costSummary.grossProfit)}</strong>
          </span>
          <span
            className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-200"
            title="Gross profit ÷ sales, for the items that have a cost (100% − cost %)"
          >
            Margin %:{' '}
            <strong className={`rounded px-1 ${costPctTone(costSummary.costPct, targetCostPct)}`}>
              {costSummary.marginPct === null ? '—' : `${(costSummary.marginPct * 100).toFixed(1)}%`}
            </strong>{' '}
            <span className="text-slate-400">target {100 - targetCostPct}%</span>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-200">
            Cost %:{' '}
            <strong className={`rounded px-1 ${costPctTone(costSummary.costPct, targetCostPct)}`}>
              {costSummary.costPct === null ? '—' : `${(costSummary.costPct * 100).toFixed(1)}%`}
            </strong>{' '}
            <span className="text-slate-400">target {targetCostPct}%</span>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 ring-1 ring-slate-200">
            Missing cost: <strong className="text-slate-900">{formatInt(costSummary.missingItems)}</strong> of{' '}
            {formatInt(costSummary.items)}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Item list */}
        <div className={`overflow-hidden rounded-xl border border-slate-200 bg-white ${showCosting ? 'lg:col-span-5' : 'lg:col-span-2'}`}>
          <div className={`overflow-y-auto ${showCosting ? 'max-h-[720px] overflow-x-auto' : 'max-h-[560px]'}`}>
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-3 py-2 text-left font-medium">Item</th>
                  {showSplit && (
                    <>
                      <th className="px-2 py-2 text-right font-medium" style={{ color: MANGGA_COLOR }}>Mangga</th>
                      <th className="px-2 py-2 text-right font-medium" style={{ color: BAR_COLOR }}>Bar</th>
                    </>
                  )}
                  <th className="px-2 py-2 text-right font-medium">{showSplit ? 'Total' : 'Sold'}</th>
                  {showCosting && (
                    <>
                      <th className="px-2 py-2 text-right font-medium" title="Average charged per item (sales ÷ qty)">Selling price</th>
                      <th className="px-2 py-2 text-right font-medium">Unit cost</th>
                      <th className="px-2 py-2 text-right font-medium">Profit / unit</th>
                      <th className="px-2 py-2 text-right font-medium">Sales</th>
                      <th className="px-2 py-2 text-right font-medium">Total cost</th>
                      <th className="px-2 py-2 text-right font-medium">Cost %</th>
                    </>
                  )}
                  <th className="px-3 py-2 text-right font-medium">Top hour</th>
                </tr>
              </thead>
              <tbody>
                {view === 'top' ? (
                  <ItemRows
                    rows={visible}
                    detail={detail}
                    onSelect={setSelected}
                    splitOf={showSplit ? splitOf : null}
                    placementsOf={placementsOf}
                    costing={costing}
                    activeMenu={activeMenu}
                  />
                ) : (
                  groups.map((g) => (
                    <React.Fragment key={g.menu}>
                      {activeMenu === 'all' && (
                        <tr>
                          <td colSpan={columns} className="bg-slate-800 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                            {g.menu}
                          </td>
                        </tr>
                      )}
                      {g.sections.map((sec) => (
                        <React.Fragment key={sec.section}>
                          <tr>
                            <td colSpan={columns - 2} className="bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">
                              {sec.section}
                            </td>
                            <td colSpan={2} className="bg-slate-100 px-3 py-1.5 text-right text-xs tabular-nums text-slate-600">
                              {formatInt(sum(sec.rows, (r) => r.qty))} sold
                            </td>
                          </tr>
                          <ItemRows
                            rows={sec.rows}
                            detail={detail}
                            onSelect={setSelected}
                            splitOf={showSplit ? splitOf : null}
                            placementsOf={placementsOf}
                    costing={costing}
                            activeMenu={g.menu}
                          />
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  ))
                )}
                {visibleOffMenu.length > 0 && (
                  <>
                    <tr>
                      <td colSpan={columns} className="bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        Sold but not on the menu list ({visibleOffMenu.length}). Check for spelling differences.
                      </td>
                    </tr>
                    <ItemRows rows={visibleOffMenu} detail={detail} onSelect={setSelected} splitOf={showSplit ? splitOf : null} placementsOf={placementsOf} activeMenu="all" costing={costing} />
                  </>
                )}
                {visible.length === 0 && visibleOffMenu.length === 0 && (
                  <tr>
                    <td colSpan={columns} className="px-3 py-8 text-center text-xs text-slate-500">
                      {query ? `No item matches "${query}".` : 'This menu has no items.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hourly detail */}
        <div className={`rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3 ${showCosting ? 'hidden' : ''}`}>
          {detail ? (
            <ItemHourlyDetail
              item={detail}
              split={showSplit ? splitOf(detail.name) : null}
              placements={placementsOf.get(detail.name) ?? []}
              hasHourly={result.hasHourly || dataset.capabilities.hasHourly}
              color={color}
            />
          ) : (
            <div className="flex h-full min-h-[300px] flex-col items-center justify-center text-center text-sm text-slate-500">
              <Clock className="mb-2 h-6 w-6 text-slate-400" />
              Search for an item or click one in the list to see which hours it sold.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const qtyClass = (qty: number) => (qty === 0 ? 'text-slate-400' : 'text-slate-700');

const ItemRows: React.FC<{
  rows: MenuItemSales[];
  detail: MenuItemSales | null;
  onSelect: (name: string) => void;
  splitOf: ((name: string) => Split) | null;
  placementsOf: Map<string, MenuPlacement[]>;
  /** Menu the rows are listed under; other menus the item is on are tagged */
  activeMenu: string;
  costing: CostingView | null;
}> = ({ rows, detail, onSelect, splitOf, placementsOf, activeMenu, costing }) => (
  <>
    {rows.map((r) => {
      const active = detail?.name === r.name;
      const split = splitOf?.(r.name);
      const menus = Array.from(new Set((placementsOf.get(r.name) ?? []).map((p) => p.menu)));
      const tags = activeMenu === 'all' ? menus : menus.filter((m) => m !== activeMenu).map((m) => `also ${m}`);
      const m = split?.mangga?.qty ?? 0;
      const b = split?.bar?.qty ?? 0;
      return (
        <tr
          key={r.name}
          onClick={() => onSelect(r.name)}
          className={`cursor-pointer border-t border-slate-100 ${active ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
        >
          <td className="px-3 py-2 text-slate-800">
            <button type="button" className="text-left cursor-pointer" onClick={() => onSelect(r.name)}>
              {r.name}
            </button>
            {tags.length > 0 && (
              <span className="mt-0.5 flex flex-wrap gap-1">
                {tags.map((t) => (
                  <span key={t} className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500">
                    {t}
                  </span>
                ))}
              </span>
            )}
          </td>
          {split && (
            <>
              <td className={`px-2 py-2 text-right tabular-nums ${qtyClass(m)}`}>{formatInt(m)}</td>
              <td className={`px-2 py-2 text-right tabular-nums ${qtyClass(b)}`}>{formatInt(b)}</td>
            </>
          )}
          <td className={`px-2 py-2 text-right tabular-nums ${r.qty === 0 ? 'text-slate-400' : 'font-semibold text-slate-900'}`}>
            {formatInt(r.qty)}
          </td>
          {costing && <CostCells row={r} costing={costing} />}
          <td className="px-3 py-2 text-right tabular-nums text-xs text-slate-500">
            {r.peakHour ? r.peakHour.label : '–'}
          </td>
        </tr>
      );
    })}
  </>
);

const CostCells: React.FC<{ row: MenuItemSales; costing: CostingView }> = ({ row, costing }) => {
  const f = costing.figures(row);
  const dim = row.qty === 0 ? 'text-slate-400' : 'text-slate-700';
  return (
    <>
      <td className={`px-2 py-2 text-right tabular-nums ${dim}`}>{row.qty === 0 ? '–' : formatRM(f.avgPrice)}</td>
      <td className="px-2 py-1.5 text-right" onClick={(e) => e.stopPropagation()}>
        <CostInput
          product={row.name}
          value={f.unitCost}
          onCommit={(_, cost) => costing.onChange(row, cost)}
          source={f.costSource}
          note={f.costNote}
        />
      </td>
      <td className={`px-2 py-2 text-right tabular-nums ${row.qty === 0 ? 'text-slate-300' : signTone(f.unitProfit)}`}>
        {f.unitProfit === null || row.qty === 0 ? '–' : formatRM(f.unitProfit)}
      </td>
      <td className={`px-2 py-2 text-right tabular-nums ${dim}`}>{formatRM(f.sales)}</td>
      <td className={`px-2 py-2 text-right tabular-nums ${dim}`}>{f.totalCost === null ? '–' : formatRM(f.totalCost)}</td>
      <td className="px-2 py-2 text-right">
        <span className={`inline-block rounded px-1.5 py-0.5 text-xs tabular-nums font-medium ${costPctTone(f.costPct, costing.target)}`}>
          {f.costPct === null ? '–' : `${(f.costPct * 100).toFixed(1)}%`}
        </span>
      </td>
    </>
  );
};

const hourRange = (h: number) => `${String(h).padStart(2, '0')}:00–${String((h + 1) % 24).padStart(2, '0')}:00`;

const ItemHourlyDetail: React.FC<{
  item: MenuItemSales;
  /** Set in the Mangga + Bar view to show both outlets side by side */
  split: Split | null;
  placements: MenuPlacement[];
  hasHourly: boolean;
  color: string;
}> = ({ item, split, placements, hasHourly, color }) => {
  const active = item.hourly.filter((h) => h.qty !== 0);
  const first = active.length ? Math.max(0, active[0].hour - 1) : 0;
  const last = active.length ? Math.min(23, active[active.length - 1].hour + 1) : 23;
  const chartData = item.hourly.slice(first, last + 1).map((h) => ({
    ...h,
    mangga: split?.mangga?.hourly[h.hour].qty ?? 0,
    bar: split?.bar?.hourly[h.hour].qty ?? 0,
  }));
  const peak = item.peakHour;
  const happyQty = item.hourly.filter((h) => isHappyHour(h.hour)).reduce((acc, h) => acc + h.qty, 0);
  const peakOf = (row?: MenuItemSales) =>
    row?.peakHour ? `${hourRange(row.peakHour.hour)} (${formatInt(row.peakHour.qty)})` : '–';

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
        <p className="text-xs text-slate-500">
          {placements.length > 0
            ? `On the menu: ${placements.map((p) => `${p.menu} › ${p.section}`).join(' · ')}`
            : 'Not on any menu list'}
        </p>
        {item.posNames.length > 0 && item.posNames.some((n) => n !== item.name) && (
          <p className="text-xs text-slate-500">POS name: {item.posNames.join(', ')}</p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Total sold" value={formatInt(item.qty)} />
        <Stat
          label="Sales"
          value={formatRM(item.sales)}
          note={hasHourly && item.qty > 0 ? `Happy hour: ${formatInt(happyQty)} (${Math.round((happyQty / item.qty) * 100)}%)` : undefined}
        />
        <Stat
          label="Best hour"
          value={peak ? hourRange(peak.hour) : '–'}
          note={peak ? `${formatInt(peak.qty)} sold` : undefined}
        />
      </div>
      {split && (
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-emerald-100 p-3">
            <div className="font-semibold" style={{ color: MANGGA_COLOR }}>Mangga</div>
            <div className="text-slate-700">
              Sold <strong>{formatInt(split.mangga?.qty ?? 0)}</strong> · {formatRM(split.mangga?.sales ?? 0)}
            </div>
            <div className="text-slate-500">Best hour: {peakOf(split.mangga)}</div>
          </div>
          <div className="rounded-lg border border-indigo-100 p-3">
            <div className="font-semibold" style={{ color: BAR_COLOR }}>Bar</div>
            <div className="text-slate-700">
              Sold <strong>{formatInt(split.bar?.qty ?? 0)}</strong> · {formatRM(split.bar?.sales ?? 0)}
            </div>
            <div className="text-slate-500">Best hour: {peakOf(split.bar)}</div>
          </div>
        </div>
      )}

      {!hasHourly ? (
        <p className="rounded-lg border border-dashed border-amber-200 bg-amber-50/50 p-4 text-xs text-slate-600">
          The loaded files have no order times, so sales by hour cannot be shown. Upload an Odoo POS Orders
          .xlsx or .csv export that includes the order Date.
        </p>
      ) : item.qty === 0 && active.length === 0 ? (
        <p className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">No sales of this item in the selected dates.</p>
      ) : (
        <>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                {chartData.some((h) => h.hour === HAPPY_HOUR.start) && (
                  <ReferenceArea
                    x1={chartData.find((h) => h.hour === HAPPY_HOUR.start)!.label}
                    x2={(chartData.find((h) => h.hour === HAPPY_HOUR.end - 1) ?? chartData.find((h) => h.hour === HAPPY_HOUR.start))!.label}
                    fill="#fef3c7"
                    fillOpacity={0.7}
                    label={{ value: 'Happy hour', position: 'insideTop', fontSize: 10, fill: '#92400e' }}
                  />
                )}
                <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(v: number) => formatInt(v)} />
                {/* Recharts does not look inside fragments, so the stacked bars are an array */}
                {split ? (
                  [
                    <Legend key="legend" wrapperStyle={{ fontSize: 12 }} />,
                    <Bar key="mangga" dataKey="mangga" name="Mangga" stackId="sold" fill={MANGGA_COLOR} />,
                    <Bar key="bar" dataKey="bar" name="Bar" stackId="sold" fill={BAR_COLOR} radius={[4, 4, 0, 0]} />,
                  ]
                ) : (
                  <Bar dataKey="qty" name="Sold" radius={[4, 4, 0, 0]}>
                    {chartData.map((h) => (
                      <Cell key={h.hour} fill={peak && h.hour === peak.hour ? color : `${color}66`} />
                    ))}
                  </Bar>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
          <table className="w-full text-xs">
            <thead className="text-slate-500">
              <tr>
                <th className="py-1 text-left font-medium">Hour</th>
                {split && (
                  <>
                    <th className="py-1 text-right font-medium">Mangga</th>
                    <th className="py-1 text-right font-medium">Bar</th>
                  </>
                )}
                <th className="py-1 text-right font-medium">{split ? 'Total' : 'Sold'}</th>
                <th className="py-1 text-right font-medium">Sales</th>
                <th className="py-1 text-right font-medium">Share</th>
              </tr>
            </thead>
            <tbody>
              {chartData.filter((h) => h.qty !== 0).map((h) => (
                <tr key={h.hour} className={`border-t border-slate-100 ${peak?.hour === h.hour ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                  <td className="py-1">
                    {hourRange(h.hour)}
                    {isHappyHour(h.hour) && (
                      <span className="ml-1.5 rounded bg-amber-100 px-1 py-0.5 text-[10px] font-medium text-amber-800">
                        Happy hour
                      </span>
                    )}
                  </td>
                  {split && (
                    <>
                      <td className="py-1 text-right tabular-nums">{formatInt(h.mangga)}</td>
                      <td className="py-1 text-right tabular-nums">{formatInt(h.bar)}</td>
                    </>
                  )}
                  <td className="py-1 text-right tabular-nums">{formatInt(h.qty)}</td>
                  <td className="py-1 text-right tabular-nums">{formatRM(h.sales)}</td>
                  <td className="py-1 text-right tabular-nums">
                    {item.qty > 0 ? `${Math.round((h.qty / item.qty) * 100)}%` : '–'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

const Stat: React.FC<{ label: string; value: string; note?: string }> = ({ label, value, note }) => (
  <div className="rounded-lg bg-slate-50 p-3">
    <div className="text-[11px] text-slate-500">{label}</div>
    <div className="text-sm font-bold text-slate-900">{value}</div>
    {note && <div className="text-[11px] text-slate-500">{note}</div>}
  </div>
);
