import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, Calculator, Download, Package, Search, Trash2, Upload } from 'lucide-react';
import type { FoodBevType } from '../types/pos';
import type { ItemAggRow } from '../utils/aggregator';
import {
  buildCostingRows,
  costingToCsv,
  countIngredients,
  parseCostValue,
  summarizeCosting,
  type CostingRow,
  type CostResolver,
  type CostSource,
} from '../utils/costing';
import { stockKind, type CostSheet, type ServingSettings } from '../utils/costSheet';
import { formatInt, formatRM, formatShortCategory } from '../utils/formatters';
import { TYPE_BADGE } from '../utils/itemTypes';

interface CostingPanelProps {
  items: ItemAggRow[];
  outletLabel: string;
  resolve: CostResolver;
  targetCostPct: number;
  onChangeCost: (product: string, cost: number | null) => void;
  onImportFile: (file: File) => void;
  onChangeTarget: (pct: number) => void;
  /** Imported stock / inventory cost list, if any */
  sheet: CostSheet | null;
  servings: ServingSettings;
  onChangeServings: (value: ServingSettings) => void;
  onRemoveSheet: () => void;
}

type SortField =
  | 'product'
  | 'foodBev'
  | 'qty'
  | 'avgPrice'
  | 'unitCost'
  | 'unitProfit'
  | 'sales'
  | 'totalCost'
  | 'grossProfit'
  | 'costPct';

const TEXT_FIELDS: SortField[] = ['product', 'foodBev'];

export function costPctTone(pct: number | null, target: number): string {
  if (pct === null) return 'text-slate-300';
  const p = pct * 100;
  if (p <= target) return 'bg-emerald-50 text-emerald-700';
  if (p <= target + 10) return 'bg-amber-50 text-amber-800';
  return 'bg-rose-50 text-rose-700';
}

export const signTone = (v: number | null) =>
  v === null ? 'text-slate-300' : v < 0 ? 'text-rose-600' : 'text-slate-900';

/** Unit cost box: typing is kept locally and saved on Enter or leaving the box. */
const show = (v: number | null) => (v === null ? '' : String(Math.round(v * 100) / 100));

/** Short label under a cost box saying where the cost came from. */
function sourceLabel(source: CostSource | null | undefined, note?: string): string | null {
  if (source === 'mixed') return 'stock + typed';
  if (source !== 'stock') return null;
  const how = note?.split(' · ').pop() ?? '';
  const split = /÷ (\d+) (glasses|shots)/.exec(how);
  return split ? `stock ÷${split[1]} ${split[2]}` : 'stock list';
}

export const CostInput: React.FC<{
  product: string;
  value: number | null;
  onCommit: (product: string, cost: number | null) => void;
  source?: CostSource | null;
  note?: string;
}> = ({ product, value, onCommit, source, note }) => {
  const [draft, setDraft] = useState(show(value));
  useEffect(() => setDraft(show(value)), [value]);
  const fromStock = source === 'stock' || source === 'mixed';
  const label = sourceLabel(source, note);

  const commit = () => {
    const trimmed = draft.trim();
    const next = trimmed === '' ? null : parseCostValue(trimmed);
    if (trimmed !== '' && next === null) {
      setDraft(value === null ? '' : String(value));
      return;
    }
    if (next !== (value === null ? null : Number(show(value)))) onCommit(product, next);
  };

  return (
    <span className="inline-flex flex-col items-end" title={note ?? (source === 'manual' ? 'Typed in' : undefined)}>
    <input
      type="text"
      inputMode="decimal"
      aria-label={`Unit cost for ${product}`}
      placeholder="—"
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
        if (e.key === 'Escape') {
          setDraft(value === null ? '' : String(value));
          (e.target as HTMLInputElement).blur();
        }
      }}
      onClick={(e) => e.stopPropagation()}
      className={`w-20 rounded-md border px-2 py-1 text-right tabular-nums focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-200 print:border-0 ${
        value === null
          ? 'border-amber-200 bg-amber-50/50'
          : fromStock
            ? 'border-sky-200 bg-sky-50/60 text-sky-800'
            : 'border-slate-200 bg-white'
      }`}
    />
    {label && <span className="mt-0.5 whitespace-nowrap text-[9px] text-sky-600">{label}</span>}
    </span>
  );
};

export const CostingPanel: React.FC<CostingPanelProps> = ({
  items,
  outletLabel,
  resolve,
  targetCostPct,
  onChangeCost,
  onImportFile,
  onChangeTarget,
  sheet,
  servings,
  onChangeServings,
  onRemoveSheet,
}) => {
  const [showUnmatched, setShowUnmatched] = useState(false);
  const [sortField, setSortField] = useState<SortField>('sales');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [pageSize, setPageSize] = useState(50);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | FoodBevType>('All');
  const [missingOnly, setMissingOnly] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const allRows = useMemo(() => buildCostingRows(items, resolve), [items, resolve]);
  const types = useMemo(
    () => Array.from(new Set(allRows.map((r) => r.foodBev))).sort(),
    [allRows]
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allRows.filter(
      (r) =>
        (typeFilter === 'All' || r.foodBev === typeFilter) &&
        (!missingOnly || r.unitCost === null) &&
        (!q || r.product.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))
    );
  }, [allRows, query, typeFilter, missingOnly]);

  const summary = useMemo(() => summarizeCosting(rows), [rows]);

  const sorted = useMemo(() => {
    return [...rows].sort((a, b) => {
      const av = a[sortField as keyof CostingRow];
      const bv = b[sortField as keyof CostingRow];
      if (typeof av === 'string' && typeof bv === 'string') {
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      // Items with no cost always go to the bottom
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortDir === 'asc' ? Number(av) - Number(bv) : Number(bv) - Number(av);
    });
  }, [rows, sortField, sortDir]);

  const visible = sorted.slice(0, pageSize);

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortField(field);
      setSortDir(TEXT_FIELDS.includes(field) ? 'asc' : 'desc');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([costingToCsv(sorted)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `costing-vs-selling-price-${outletLabel.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const SortHeader: React.FC<{ field: SortField; label: string; alignRight?: boolean; hint?: string }> = ({
    field,
    label,
    alignRight,
    hint,
  }) => {
    const active = sortField === field;
    return (
      <th
        onClick={() => handleSort(field)}
        title={hint}
        className={`cursor-pointer select-none whitespace-nowrap px-3 py-2.5 text-xs font-semibold text-slate-600 hover:text-slate-900 ${
          alignRight ? 'text-right' : 'text-left'
        }`}
      >
        <span className="inline-flex items-center gap-1">
          {label}
          {active ? (
            sortDir === 'asc' ? (
              <ArrowUp className="h-3 w-3 text-indigo-600" />
            ) : (
              <ArrowDown className="h-3 w-3 text-indigo-600" />
            )
          ) : (
            <ArrowUpDown className="h-3 w-3 text-slate-300" />
          )}
        </span>
      </th>
    );
  };

  const tiles = [
    {
      label: 'Sales (costed items)',
      value: formatRM(summary.costedSales),
      note:
        summary.uncostedSales !== 0
          ? `${formatRM(summary.uncostedSales)} more from items without a cost`
          : 'All items have a cost',
    },
    { label: 'Total Cost', value: formatRM(summary.totalCost), note: 'Unit cost × qty sold' },
    {
      label: 'Gross Profit',
      value: formatRM(summary.grossProfit),
      note: summary.marginPct === null ? '—' : `${(summary.marginPct * 100).toFixed(1)}% margin`,
    },
    {
      label: 'Cost %',
      value: summary.costPct === null ? '—' : `${(summary.costPct * 100).toFixed(1)}%`,
      note: `Target ${targetCostPct}%`,
      tone: costPctTone(summary.costPct, targetCostPct),
    },
    {
      label: 'Items missing cost',
      value: `${formatInt(summary.missingItems)} of ${formatInt(summary.items)}`,
      note: summary.missingItems > 0 ? 'Enter in the table or import a file' : 'Done',
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-slate-600" />
            <h2 className="text-base font-bold text-slate-900">
              Costing vs Selling Price — {outletLabel}
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Unit cost, average selling price and quantity sold side by side. Selling price and
            quantity come from the POS; type unit costs in the table or import a costing file.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onImportFile(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            title='CSV or Excel with an "Item" column and a "Unit Cost" column'
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            Import costs
          </button>
          <button
            type="button"
            onClick={handleDownload}
            title="Download this list as CSV. Fill in Unit Cost and import it back."
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            Download CSV
          </button>
        </div>
      </div>

      {sheet ? (
        <StockListBox
          sheet={sheet}
          rows={allRows}
          servings={servings}
          onChangeServings={onChangeServings}
          onRemove={onRemoveSheet}
          showUnmatched={showUnmatched}
          onToggleUnmatched={() => setShowUnmatched((v) => !v)}
        />
      ) : (
        <p className="mb-4 rounded-xl border border-dashed border-slate-200 p-3 text-xs text-slate-500 print:hidden">
          Tip: import your monthly inventory report (with a "Cost Price" column) with <strong>Import costs</strong>.
          Bottled drinks are matched by name; wine and spirits bottles are split into glasses or shots; raw
          ingredients are left out. Costs you type yourself always come first.
        </p>
      )}

      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className="rounded-xl border border-slate-100 bg-slate-50/60 p-3">
            <div className="text-[11px] font-medium text-slate-500">{t.label}</div>
            <div
              className={`mt-1 inline-block rounded text-base font-bold tabular-nums ${
                t.tone ? `${t.tone} px-1.5` : 'text-slate-900'
              }`}
            >
              {t.value}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">{t.note}</div>
          </div>
        ))}
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs print:hidden">
        <label className="relative">
          <Search className="pointer-events-none absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search item"
            aria-label="Search costing list"
            className="w-48 rounded-lg border border-slate-200 py-1.5 pl-7 pr-2 focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'All' | FoodBevType)}
          aria-label="Filter by type"
          className="rounded-lg border border-slate-200 bg-white px-2 py-1.5"
        >
          <option value="All">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <label className="inline-flex items-center gap-1.5 text-slate-600">
          <input
            type="checkbox"
            checked={missingOnly}
            onChange={(e) => setMissingOnly(e.target.checked)}
          />
          Missing cost only
        </label>
        <label className="ml-auto inline-flex items-center gap-1.5 text-slate-600">
          Target cost %
          <input
            type="number"
            min={1}
            max={99}
            value={targetCostPct}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (n > 0 && n < 100) onChangeTarget(n);
            }}
            className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-right tabular-nums"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400">
          No items match the current filters.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="w-10 px-3 py-2.5 text-left text-xs font-semibold text-slate-400">#</th>
                <SortHeader field="product" label="Item" />
                <SortHeader field="foodBev" label="Type" />
                <SortHeader field="qty" label="Qty Sold" alignRight />
                <SortHeader
                  field="avgPrice"
                  label="Selling Price"
                  alignRight
                  hint="Average price charged per item (sales ÷ qty), after discounts"
                />
                <SortHeader field="unitCost" label="Unit Cost" alignRight />
                <SortHeader field="unitProfit" label="Profit / Unit" alignRight />
                <SortHeader field="sales" label="Total Sales" alignRight />
                <SortHeader field="totalCost" label="Total Cost" alignRight />
                <SortHeader field="grossProfit" label="Gross Profit" alignRight />
                <SortHeader field="costPct" label="Cost %" alignRight />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((r, idx) => (
                <tr key={r.product} className="hover:bg-slate-50/80">
                  <td className="px-3 py-2 tabular-nums text-slate-400">{idx + 1}</td>
                  <td className="px-3 py-2">
                    <div className="font-medium text-slate-900">{r.product}</div>
                    <div className="text-[10px] text-slate-400" title={r.category}>
                      {formatShortCategory(r.category, 40)}
                    </div>
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-medium ${TYPE_BADGE[r.foodBev] ?? TYPE_BADGE.Other}`}
                    >
                      {r.foodBev}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums text-slate-900">
                    {formatInt(r.qty)}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-slate-900">
                    {formatRM(r.avgPrice)}
                  </td>
                  <td className="px-3 py-1.5 text-right">
                    <CostInput product={r.product} value={r.unitCost} onCommit={onChangeCost} source={r.costSource} note={r.costNote} />
                  </td>
                  <td className={`px-3 py-2 text-right tabular-nums ${signTone(r.unitProfit)}`}>
                    {r.unitProfit === null ? '—' : formatRM(r.unitProfit)}
                  </td>
                  <td className="px-3 py-2 text-right font-semibold tabular-nums text-slate-900">
                    {formatRM(r.sales)}
                  </td>
                  <td className="px-3 py-2 text-right tabular-nums text-slate-700">
                    {r.totalCost === null ? '—' : formatRM(r.totalCost)}
                  </td>
                  <td className={`px-3 py-2 text-right font-semibold tabular-nums ${signTone(r.grossProfit)}`}>
                    {r.grossProfit === null ? '—' : formatRM(r.grossProfit)}
                  </td>
                  <td className="px-3 py-2 text-right">
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 tabular-nums font-medium ${costPctTone(r.costPct, targetCostPct)}`}
                    >
                      {r.costPct === null ? '—' : `${(r.costPct * 100).toFixed(1)}%`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rows.length > 25 && (
        <div className="mt-3 flex items-center justify-between text-xs print:hidden">
          <span className="text-slate-500">
            Showing {visible.length} of {rows.length} items
          </span>
          <div className="flex items-center gap-2">
            <span className="text-slate-500">Rows:</span>
            {[25, 50, 100, rows.length].map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setPageSize(sz)}
                className={`rounded-lg px-2.5 py-1 font-medium cursor-pointer ${
                  pageSize === sz ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {sz === rows.length ? 'All' : sz}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-3 text-[11px] text-slate-400">
        Cost % = total cost ÷ total sales. Green is at or under the target, amber is up to 10
        points over, red is more than 10 points over. Discount lines are left out. Blue costs come
        from the stock list (hover to see how); white ones were typed in and take priority. Costs are
        saved in this browser.
      </p>
    </section>
  );
};

/** Summary of the imported stock list: what matched, and serving sizes. */
const StockListBox: React.FC<{
  sheet: CostSheet;
  rows: CostingRow[];
  servings: ServingSettings;
  onChangeServings: (value: ServingSettings) => void;
  onRemove: () => void;
  showUnmatched: boolean;
  onToggleUnmatched: () => void;
}> = ({ sheet, rows, servings, onChangeServings, onRemove, showUnmatched, onToggleUnmatched }) => {
  const used = new Set<string>();
  let costedFromStock = 0;
  for (const r of rows) {
    if (r.costSource !== 'stock' || !r.costNote) continue;
    costedFromStock += 1;
    const m = /^Stock list: (.*) · /.exec(r.costNote);
    if (m) used.add(m[1]);
  }
  const ingredients = countIngredients(sheet.items);
  const unmatched = sheet.items.filter(
    (i) => !used.has(i.name) && stockKind(i.category) !== 'ingredient'
  );
  const num = (key: keyof ServingSettings, label: string) => (
    <label className="inline-flex items-center gap-1.5">
      {label}
      <input
        type="number"
        min={1}
        max={200}
        value={servings[key]}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (n > 0 && n < 1000) onChangeServings({ ...servings, [key]: n });
        }}
        className="w-14 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-right tabular-nums"
      />
    </label>
  );
  return (
    <div className="mb-4 rounded-xl border border-sky-100 bg-sky-50/50 p-3 text-xs text-slate-700">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-1.5 font-medium text-slate-900">
          <Package className="h-3.5 w-3.5 text-sky-600" />
          Stock list: {sheet.fileName}
        </span>
        <span>
          {sheet.items.length} stock items · gives a cost to <strong>{costedFromStock}</strong> items sold here
        </span>
        <span className="text-slate-500">{ingredients} raw ingredients not used (need a recipe)</span>
        <span className="ml-auto inline-flex flex-wrap items-center gap-3 print:hidden">
          {num('glassesPerBottle', 'Wine glasses / bottle')}
          {num('shotsPerBottle', 'Spirit shots / bottle')}
          <button
            type="button"
            onClick={() => {
              if (window.confirm(`Remove the stock list "${sheet.fileName}"? Costs you typed in are kept.`)) onRemove();
            }}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-rose-700 hover:bg-rose-50 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Remove
          </button>
        </span>
      </div>
      {unmatched.length > 0 && (
        <div className="mt-2">
          <button type="button" onClick={onToggleUnmatched} className="text-sky-700 underline-offset-2 hover:underline cursor-pointer">
            {showUnmatched ? 'Hide' : 'Show'} {unmatched.length} stock items with no match among the items sold here
          </button>
          {showUnmatched && (
            <ul className="mt-1.5 columns-1 gap-6 text-slate-600 sm:columns-2 lg:columns-3">
              {unmatched.map((i) => (
                <li key={i.name}>
                  {i.name} <span className="text-slate-400">· {i.category} · {formatRM(i.cost)}</span>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-1 text-[11px] text-slate-500">
            Not sold in this period, or spelled differently in the POS: type its cost in the table, or add the POS
            spelling to the stock list.
          </p>
        </div>
      )}
    </div>
  );
};
