import React, { useMemo, useState } from 'react';
import { Clock, ListChecks, Pencil, Search, UtensilsCrossed, Wine, X } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { FilterState, ParsedDataset } from '../types/pos';
import {
  MENUS,
  type MenuId,
  loadCustomMenuItems,
  parseMenuText,
  saveCustomMenuItems,
  searchKey,
} from '../utils/menus';
import { computeMenuSales, type MenuItemSales } from '../utils/menuSales';
import { formatInt, formatRM } from '../utils/formatters';

interface MenuItemsTabProps {
  dataset: ParsedDataset;
  filters: FilterState;
}

const MENU_COLOR: Record<MenuId, string> = { mangga: '#059669', bar: '#4f46e5' };

export const MenuItemsTab: React.FC<MenuItemsTabProps> = ({ dataset, filters }) => {
  const [menuId, setMenuId] = useState<MenuId>('mangga');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [custom, setCustom] = useState(() => loadCustomMenuItems());
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');

  const menu = MENUS.find((m) => m.id === menuId)!;
  const menuItems = custom[menuId] ?? menu.items;
  const color = MENU_COLOR[menuId];

  const result = useMemo(
    () => computeMenuSales(dataset, filters, menu.outlets, menuItems),
    [dataset, filters, menu.outlets, menuItems]
  );

  const q = searchKey(query);
  const matches = (r: MenuItemSales) =>
    !q || searchKey(r.name).includes(q) || r.posNames.some((n) => searchKey(n).includes(q));
  const visible = result.items.filter(matches);
  const visibleOffMenu = result.offMenu.filter(matches);

  // Show the chosen item, or the only search match, or the best seller among the matches
  const detail =
    [...result.items, ...result.offMenu].find((r) => r.name === selected && matches(r)) ??
    (q ? (visible[0] ?? visibleOffMenu[0]) : undefined) ??
    null;

  const switchMenu = (id: MenuId) => {
    setMenuId(id);
    setSelected(null);
    setQuery('');
    setEditing(false);
  };

  const startEditing = () => {
    setDraft(menuItems.join('\n'));
    setEditing(true);
  };

  const saveDraft = () => {
    const items = parseMenuText(draft);
    const next = { ...custom, [menuId]: items };
    setCustom(next);
    saveCustomMenuItems(next);
    setEditing(false);
    setSelected(null);
  };

  const restorePrinted = () => {
    if (!window.confirm(`Replace your edited list with the ${menu.source}?`)) return;
    const next = { ...custom };
    delete next[menuId];
    setCustom(next);
    saveCustomMenuItems(next);
    setEditing(false);
    setSelected(null);
  };

  const period =
    filters.dateFrom || filters.dateTo
      ? `${filters.dateFrom || 'start'} to ${filters.dateTo || 'end'}`
      : 'All dates loaded';

  return (
    <section className="space-y-4">
      {/* Menu switch + summary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
          {MENUS.map((m) => {
            const Icon = m.id === 'bar' ? Wine : UtensilsCrossed;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => switchMenu(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer ${
                  menuId === m.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                <Icon className="h-4 w-4" />
                {m.name}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            {period}
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Items sold: <strong className="text-slate-900">{formatInt(result.totalQty)}</strong>
          </span>
          <span className="rounded-lg bg-white px-3 py-1.5 text-slate-600 ring-1 ring-slate-200">
            Sales: <strong className="text-slate-900">{formatRM(result.totalSales)}</strong>
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Counts sales at {menu.outlets.join(', ')} only. Uses the date range above; the outlet, type and
        search filters above do not apply here. Refunds reduce the counts; cancelled and draft orders are left out.
      </p>

      {/* Menu list editor */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm text-slate-700">
            <ListChecks className="h-4 w-4 text-slate-500" />
            {menuItems.length > 0 ? (
              <span>
                {menu.name}: <strong>{menuItems.length}</strong> items on the list
                <span className="text-slate-500">
                  {' '}
                  · {custom[menuId] ? 'edited in this browser' : `from the ${menu.source}`}
                </span>
              </span>
            ) : (
              <span>
                No menu list yet, so every item sold at this outlet is shown. Add the items from the {menu.name.toLowerCase()} to
                also see which ones sold nothing.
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
              {custom[menuId] && (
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
          placeholder={`Search the ${menu.name.toLowerCase()}…`}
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
                  <th className="px-3 py-2 text-right font-medium">Sold</th>
                  <th className="px-3 py-2 text-right font-medium">Top hour</th>
                </tr>
              </thead>
              <tbody>
                <ItemRows rows={visible} detail={detail} onSelect={setSelected} />
                {visibleOffMenu.length > 0 && (
                  <>
                    <tr>
                      <td colSpan={3} className="bg-amber-50 px-3 py-2 text-xs text-amber-900">
                        Sold here but not on the menu list ({visibleOffMenu.length}). Check for spelling
                        differences.
                      </td>
                    </tr>
                    <ItemRows rows={visibleOffMenu} detail={detail} onSelect={setSelected} />
                  </>
                )}
                {visible.length === 0 && visibleOffMenu.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-3 py-8 text-center text-xs text-slate-500">
                      {query ? `No item matches "${query}".` : 'No sales for this menu in the selected dates.'}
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
            <ItemHourlyDetail item={detail} hasHourly={result.hasHourly} color={color} />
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

const ItemRows: React.FC<{
  rows: MenuItemSales[];
  detail: MenuItemSales | null;
  onSelect: (name: string) => void;
}> = ({ rows, detail, onSelect }) => (
  <>
    {rows.map((r) => {
      const active = detail?.name === r.name;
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
          <td className={`px-3 py-2 text-right tabular-nums ${r.qty === 0 ? 'text-slate-400' : 'font-semibold text-slate-900'}`}>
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

const ItemHourlyDetail: React.FC<{ item: MenuItemSales; hasHourly: boolean; color: string }> = ({
  item,
  hasHourly,
  color,
}) => {
  const active = item.hourly.filter((h) => h.qty !== 0);
  const first = active.length ? Math.max(0, active[0].hour - 1) : 0;
  const last = active.length ? Math.min(23, active[active.length - 1].hour + 1) : 23;
  const chartData = item.hourly.slice(first, last + 1);
  const peak = item.peakHour;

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
          value={peak ? `${peak.label}–${String((peak.hour + 1) % 24).padStart(2, '0')}:00` : '–'}
          note={peak ? `${formatInt(peak.qty)} sold` : undefined}
        />
      </div>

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
                <Tooltip
                  cursor={{ fill: '#f1f5f9' }}
                  formatter={(v: number, name: string) => (name === 'qty' ? [formatInt(v), 'Sold'] : [formatRM(v), 'Sales'])}
                />
                <Bar dataKey="qty" radius={[4, 4, 0, 0]}>
                  {chartData.map((h) => (
                    <Cell key={h.hour} fill={peak && h.hour === peak.hour ? color : `${color}66`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <table className="w-full text-xs">
            <thead className="text-slate-500">
              <tr>
                <th className="py-1 text-left font-medium">Hour</th>
                <th className="py-1 text-right font-medium">Sold</th>
                <th className="py-1 text-right font-medium">Sales</th>
                <th className="py-1 text-right font-medium">Share</th>
              </tr>
            </thead>
            <tbody>
              {active.map((h) => (
                <tr key={h.hour} className={`border-t border-slate-100 ${peak?.hour === h.hour ? 'font-semibold text-slate-900' : 'text-slate-700'}`}>
                  <td className="py-1">
                    {h.label}–{String((h.hour + 1) % 24).padStart(2, '0')}:00
                  </td>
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
