import React, { useMemo, useState } from 'react';
import { Gift, Info } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Legend, ReferenceArea, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { FilterState, ParsedDataset } from '../types/pos';
import {
  COMPLIMENTARY_MENU,
  HAPPY_HOUR,
  MENU_LINES,
  SALES_POINTS,
  type SalesPointId,
  entriesOnMenu,
  loadCustomMenuLines,
  parseMenu,
} from '../utils/menus';
import { computeComplimentary, type ComplimentaryRow } from '../utils/complimentary';
import { formatInt, formatRM, formatShortDate } from '../utils/formatters';

interface ComplimentaryTabProps {
  dataset: ParsedDataset;
  filters: FilterState;
}

const MANGGA_COLOR = '#059669';
const BAR_COLOR = '#4f46e5';
const hourLabel = (h: number) => `${String(h).padStart(2, '0')}:00`;

export const ComplimentaryTab: React.FC<ComplimentaryTabProps> = ({ dataset, filters }) => {
  const [pointId, setPointId] = useState<SalesPointId>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const point = SALES_POINTS.find((p) => p.id === pointId)!;

  // The menu list as edited on the Menu Items tab, or the printed menus
  const menuEntries = useMemo(() => {
    const parsed = parseMenu(loadCustomMenuLines() ?? MENU_LINES);
    return {
      entries: entriesOnMenu(parsed, COMPLIMENTARY_MENU),
      outlets: parsed.outlets[COMPLIMENTARY_MENU] ?? [],
    };
  }, []);

  const result = useMemo(
    () =>
      computeComplimentary(dataset, filters, point.outlets, menuEntries.entries, menuEntries.outlets),
    [dataset, filters, point.outlets, menuEntries]
  );

  const allRows = [...result.menuRows, ...result.otherRows];
  const detail = allRows.find((r) => r.name === selected) ?? null;
  const showSplit = pointId === 'all';

  const period =
    filters.dateFrom || filters.dateTo
      ? `${filters.dateFrom || 'start'} to ${filters.dateTo || 'end'}`
      : 'All dates loaded';

  const hourlySource = detail ? detail.hourly : result.hourly;
  const firstHour = hourlySource.findIndex((q) => q !== 0);
  const lastHour = 23 - [...hourlySource].reverse().findIndex((q) => q !== 0);
  const hourlyData =
    firstHour === -1
      ? []
      : hourlySource
          .map((qty, hour) => ({ hour, label: hourLabel(hour), qty }))
          .slice(Math.max(0, firstHour - 1), Math.min(23, lastHour + 1) + 1);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1" role="group" aria-label="Given at">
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
        <span className="rounded-lg bg-white px-3 py-1.5 text-xs text-slate-600 ring-1 ring-slate-200">{period}</span>
      </div>

      <p className="flex items-start gap-2 text-xs text-slate-500">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>
          An item counts as complimentary when it was keyed in with a quantity but a value of RM 0 on a valid order
          (refunds, cancelled and draft orders are left out). Drinks on the Cool Down card are listed first; anything
          else keyed in at RM 0 is listed below them. The Cool Down card is a Bar menu, so free drinks keyed in at Mangga
          are listed with the other items, not counted as Cool Down drinks. Counting {point.outlets.join(', ')} within the date range above.
        </span>
      </p>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Kpi
          label="Complimentary drinks"
          value={formatInt(result.menuQty)}
          note={showSplit ? `Mangga ${formatInt(sum(result.menuRows, 'mangga'))} · Bar ${formatInt(sum(result.menuRows, 'bar'))}` : 'From the Cool Down card'}
          highlight
        />
        <Kpi
          label="Receipts with complimentary drinks"
          value={formatInt(result.menuReceipts)}
          note={result.menuReceipts > 0 ? `${(result.menuQty / result.menuReceipts).toFixed(1)} drinks per receipt` : undefined}
        />
        <Kpi
          label="Value at usual price (estimate)"
          value={formatRM(result.estimatedValue)}
          note={
            result.unpricedQty > 0
              ? `${formatInt(result.unpricedQty)} drinks had no paid sale to price them by`
              : 'Average price paid for each drink in the period'
          }
        />
        <Kpi
          label="Other items keyed in at RM 0"
          value={formatInt(result.otherQty)}
          note={`${result.otherRows.length} different items`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Item list */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-2">
          <div className="max-h-[620px] overflow-y-auto">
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
                  <th className="px-2 py-2 text-right font-medium">Free</th>
                  <th className="px-3 py-2 text-right font-medium">Receipts</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={showSplit ? 5 : 3} className="bg-indigo-900 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                    Cool Down card
                  </td>
                </tr>
                {result.menuRows.length === 0 ? (
                  <tr>
                    <td colSpan={showSplit ? 5 : 3} className="px-3 py-4 text-xs text-slate-500">
                      Your menu list has no "# {COMPLIMENTARY_MENU}" menu. Add it on the Menu Items tab, or restore the printed menus.
                    </td>
                  </tr>
                ) : (
                  <Rows rows={result.menuRows} selected={selected} onSelect={setSelected} showSplit={showSplit} />
                )}
                <tr>
                  <td colSpan={showSplit ? 5 : 3} className="bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
                    Other items keyed in at RM 0 ({result.otherRows.length})
                  </td>
                </tr>
                {result.otherRows.length === 0 ? (
                  <tr>
                    <td colSpan={showSplit ? 5 : 3} className="px-3 py-4 text-xs text-slate-500">None in the selected dates.</td>
                  </tr>
                ) : (
                  <Rows rows={result.otherRows} selected={selected} onSelect={setSelected} showSplit={showSplit} />
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts */}
        <div className="space-y-4 lg:col-span-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                {detail ? `${detail.name} — given free by hour` : 'Complimentary drinks by hour'}
              </h3>
              {detail && (
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-xs text-indigo-700 hover:underline cursor-pointer"
                >
                  Show all complimentary drinks
                </button>
              )}
            </div>
            {detail && (
              <p className="mb-2 text-xs text-slate-500">
                {formatInt(detail.qty)} given free on {formatInt(detail.receipts)} receipts
                {detail.avgPaidPrice !== null ? ` · usually sold at ${formatRM(detail.avgPaidPrice)}` : ''}
                {detail.posNames.some((n) => n !== detail.name) ? ` · POS name: ${detail.posNames.join(', ')}` : ''}
              </p>
            )}
            {!result.hasHourly && !dataset.capabilities.hasHourly ? (
              <p className="rounded-lg border border-dashed border-amber-200 bg-amber-50/50 p-4 text-xs text-slate-600">
                The loaded files have no order times, so this cannot be shown by hour.
              </p>
            ) : hourlyData.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">Nothing given free in the selected dates.</p>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    {hourlyData.some((h) => h.hour === HAPPY_HOUR.start) && (
                      <ReferenceArea
                        x1={hourLabel(HAPPY_HOUR.start)}
                        x2={hourLabel(hourlyData.some((h) => h.hour === HAPPY_HOUR.end - 1) ? HAPPY_HOUR.end - 1 : HAPPY_HOUR.start)}
                        fill="#fef3c7"
                        fillOpacity={0.7}
                        label={{ value: 'Happy hour', position: 'insideTop', fontSize: 10, fill: '#92400e' }}
                      />
                    )}
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(v: number) => [formatInt(v), 'Free']} />
                    <Bar dataKey="qty" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <h3 className="mb-2 text-sm font-bold text-slate-900">Complimentary drinks by day</h3>
            {result.daily.length === 0 ? (
              <p className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">No complimentary drinks in the selected dates.</p>
            ) : (
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={result.daily.map((d) => ({ ...d, label: formatShortDate(d.dateKey) }))}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} minTickGap={16} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                    <Tooltip cursor={{ fill: '#f1f5f9' }} formatter={(v: number) => formatInt(v)} />
                    {/* Recharts does not look inside fragments, so the stacked bars are an array */}
                    {showSplit
                      ? [
                          <Legend key="legend" wrapperStyle={{ fontSize: 12 }} />,
                          <Bar key="m" dataKey="mangga" name="Mangga" stackId="d" fill={MANGGA_COLOR} />,
                          <Bar key="b" dataKey="bar" name="Bar" stackId="d" fill={BAR_COLOR} radius={[4, 4, 0, 0]} />,
                        ]
                      : <Bar dataKey="qty" name="Free" fill="#6366f1" radius={[4, 4, 0, 0]} />}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

function sum(rows: ComplimentaryRow[], key: 'qty' | 'mangga' | 'bar'): number {
  return rows.reduce((acc, r) => acc + r[key], 0);
}

const Rows: React.FC<{
  rows: ComplimentaryRow[];
  selected: string | null;
  onSelect: (name: string) => void;
  showSplit: boolean;
}> = ({ rows, selected, onSelect, showSplit }) => (
  <>
    {rows.map((r) => (
      <tr
        key={r.name}
        onClick={() => onSelect(r.name)}
        className={`cursor-pointer border-t border-slate-100 ${selected === r.name ? 'bg-indigo-50' : 'hover:bg-slate-50'}`}
      >
        <td className="px-3 py-2 text-slate-800">
          <button type="button" className="text-left cursor-pointer" onClick={() => onSelect(r.name)}>
            {r.name}
          </button>
        </td>
        {showSplit && (
          <>
            <td className={`px-2 py-2 text-right tabular-nums ${r.mangga ? 'text-slate-700' : 'text-slate-400'}`}>{formatInt(r.mangga)}</td>
            <td className={`px-2 py-2 text-right tabular-nums ${r.bar ? 'text-slate-700' : 'text-slate-400'}`}>{formatInt(r.bar)}</td>
          </>
        )}
        <td className={`px-2 py-2 text-right tabular-nums ${r.qty ? 'font-semibold text-slate-900' : 'text-slate-400'}`}>
          {formatInt(r.qty)}
        </td>
        <td className="px-3 py-2 text-right tabular-nums text-xs text-slate-500">{formatInt(r.receipts)}</td>
      </tr>
    ))}
  </>
);

const Kpi: React.FC<{ label: string; value: string; note?: string; highlight?: boolean }> = ({
  label,
  value,
  note,
  highlight,
}) => (
  <div className={`rounded-xl border p-4 ${highlight ? 'border-indigo-200 bg-indigo-50' : 'border-slate-200 bg-white'}`}>
    <div className="flex items-center gap-1.5 text-xs text-slate-500">
      {highlight && <Gift className="h-3.5 w-3.5 text-indigo-600" />}
      {label}
    </div>
    <div className="mt-1 text-xl font-bold text-slate-900">{value}</div>
    {note && <div className="mt-0.5 text-[11px] text-slate-500">{note}</div>}
  </div>
);
