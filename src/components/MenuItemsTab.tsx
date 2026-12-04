import React, { useMemo, useState } from 'react';
import { Clock, ListChecks, Pencil, Search, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { FilterState, ParsedDataset } from '../types/pos';
import {
  MENU_ITEMS,
  MENU_SOURCE,
  SALES_POINTS,
  type SalesPointId,
  loadCustomMenuItems,
  parseMenuText,
  saveCustomMenuItems,
  searchKey,
} from '../utils/menus';
import { computeMenuSales, type MenuItemSales, type MenuSalesResult } from '../utils/menuSales';
import { formatInt, formatRM } from '../utils/formatters';

interface MenuItemsTabProps {
  dataset: ParsedDataset;
  filters: FilterState;
}

const MANGGA_COLOR = '#059669';
const BAR_COLOR = '#4f46e5';
const POINT_COLOR: Record<SalesPointId, string> = { all: '#334155', mangga: MANGGA_COLOR, bar: BAR_COLOR };

/** The same item's sales at Mangga and at the Bar, for the side-by-side view. */
interface Split {
  mangga?: MenuItemSales;
  bar?: MenuItemSales;
}

export const MenuItemsTab: React.FC<MenuItemsTabProps> = ({ dataset, filters }) => {
  const [pointId, setPointId] = useState<SalesPointId>('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [custom, setCustom] = useState<string[] | null>(() => loadCustomMenuItems());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const menuItems = custom ?? MENU_ITEMS;
  const point = SALES_POINTS.find((p) => p.id === pointId)!;
  const color = POINT_COLOR[pointId];
  const showSplit = pointId === 'all';

  const results = useMemo(() => {
    const out = {} as Record<SalesPointId, MenuSalesResult>;
    for (const p of SALES_POINTS) out[p.id] = computeMenuSales(dataset, filters, p.outlets, menuItems);
    return out;
  }, [dataset, filters, menuItems]);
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
  const visible = result.items.filter(matches);
  const visibleOffMenu = result.offMenu.filter(matches);

  // Show the chosen item, or else the best seller among the search matches
  const detail =
    [...result.items, ...result.offMenu].find((r) => r.name === selected && matches(r)) ??
    (q ? (visible[0] ?? visibleOffMenu[0]) : undefined) ??
    null;

  const startEditing = () => {
    setDraft(menuItems.join('\n'));
    setEditing(true);
  };

  const saveDraft = () => {
    const items = parseMenuText(draft);
    setCustom(items);
    saveCustomMenuItems(items);
    setEditing(false);
    setSelected(null);
  };

  const restorePrinted = () => {
    if (!window.confirm('Replace your edited list with the printed Mangga menu?')) return;
    setCustom(null);
    saveCustomMenuItems(null);
    setEditing(false);
    setSelected(null);
  };

  const period =
    filters.dateFrom || filters.dateTo
      ? `${filters.dateFrom || 'start'} to ${filters.dateTo || 'end'}`
      : 'All dates loaded';
  const columns = showSplit ? 5 : 3;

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
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">{period}</span>
          {showSplit && (
            <>
              <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
                Mangga: <strong style={{ color: MANGGA_COLOR }}>{formatInt(results.mangga.totalQty)}</strong>
              </span>
              <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
                Bar: <strong style={{ color: BAR_COLOR }}>{formatInt(results.bar.totalQty)}</strong>
              </span>
            </>
          )}
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Items sold: <strong className="text-slate-900">{formatInt(result.totalQty)}</strong>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Sales: <strong className="text-slate-900">{formatRM(result.totalSales)}</strong>
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        The Mangga menu is sold at both Mangga and the Bar. Counting sales at {point.outlets.join(', ')}. Uses the
        date range above; the outlet, type and search filters above do not apply here. Refunds reduce the counts;
        cancelled and draft orders are left out.
      </p>

      {/* Menu list editor */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <ListChecks className="h-4 w-4 text-slate-500" />
            {menuItems.length > 0 ? (
              <span>
                Mangga menu: <strong>{menuItems.length}</strong> items
                <span className="text-slate-500">
                  {' '}
                  · {custom ? 'edited in this browser' : `from the ${MENU_SOURCE}`}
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
              One item per line. If the POS spells an item differently, add its POS name after a | (e.g. Mango Juice | Mango). Matching ignores capitals, punctuation, POS codes like [J4] or (TBM), and words like Hot, Iced, Glass and Bottle.
            </label>
            <textarea
              id="menu-draft"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={10}
              className="w-full rounded-lg border border-slate-300 p-2 font-mono text-xs focus:border-indigo-500 focus:outline-none"
              placeholder={'Nasi Lemak Ayam Berempah\nMango Juice | Mango\nLatte'}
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
          placeholder="Search the menu…"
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

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Item list */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-2">
          <div className="max-h-[560px] overflow-y-auto">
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
                  <th className="px-3 py-2 text-right font-medium">Top hour</th>
                </tr>
              </thead>
              <tbody>
                <ItemRows rows={visible} detail={detail} onSelect={setSelected} splitOf={showSplit ? splitOf : null} />
                {visibleOffMenu.length > 0 && (
                  <>
                    <tr>
                      <td colSpan={columns} className="bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        Sold but not on the menu list ({visibleOffMenu.length}). Check for spelling differences.
                      </td>
                    </tr>
                    <ItemRows rows={visibleOffMenu} detail={detail} onSelect={setSelected} splitOf={showSplit ? splitOf : null} />
                  </>
                )}
                {visible.length === 0 && visibleOffMenu.length === 0 && (
                  <tr>
                    <td colSpan={columns} className="px-3 py-8 text-center text-xs text-slate-500">
                      {query ? `No item matches "${query}".` : 'No sales in the selected dates.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Hourly detail */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-3">
          {detail ? (
            <ItemHourlyDetail
              item={detail}
              split={showSplit ? splitOf(detail.name) : null}
              hasHourly={result.hasHourly}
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
}> = ({ rows, detail, onSelect, splitOf }) => (
  <>
    {rows.map((r) => {
      const active = detail?.name === r.name;
      const split = splitOf?.(r.name);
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
          <td className="px-3 py-2 text-right tabular-nums text-xs text-slate-500">
            {r.peakHour ? r.peakHour.label : '–'}
          </td>
        </tr>
      );
    })}
  </>
);

const hourRange = (h: number) => `${String(h).padStart(2, '0')}:00–${String((h + 1) % 24).padStart(2, '0')}:00`;

const ItemHourlyDetail: React.FC<{
  item: MenuItemSales;
  /** Set in the Mangga + Bar view to show both outlets side by side */
  split: Split | null;
  hasHourly: boolean;
  color: string;
}> = ({ item, split, hasHourly, color }) => {
  const active = item.hourly.filter((h) => h.qty !== 0);
  const first = active.length ? Math.max(0, active[0].hour - 1) : 0;
  const last = active.length ? Math.min(23, active[active.length - 1].hour + 1) : 23;
  const chartData = item.hourly.slice(first, last + 1).map((h) => ({
    ...h,
    mangga: split?.mangga?.hourly[h.hour].qty ?? 0,
    bar: split?.bar?.hourly[h.hour].qty ?? 0,
  }));
  const peak = item.peakHour;
  const peakOf = (row?: MenuItemSales) =>
    row?.peakHour ? `${hourRange(row.peakHour.hour)} (${formatInt(row.peakHour.qty)})` : '–';

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900">{item.name}</h3>
        {item.posNames.length > 0 && item.posNames.some((n) => n !== item.name) && (
          <p className="text-xs text-slate-500">POS name: {item.posNames.join(', ')}</p>
        )}
      </div>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Total sold" value={formatInt(item.qty)} />
        <Stat label="Sales" value={formatRM(item.sales)} />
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
                  <td className="py-1">{hourRange(h.hour)}</td>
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
