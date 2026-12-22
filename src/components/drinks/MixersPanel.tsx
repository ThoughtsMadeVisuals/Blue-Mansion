import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Copy, FileDown, FlaskConical, Pencil, Plus, Trash2 } from 'lucide-react';
import type { CostIndex, Drink, Ingredient, Mixer } from '../../utils/drinkCosting';
import {
  costMixer,
  drinksUsing,
  emptyMixer,
  formatQty,
  formatUnitCost,
  mixersUsing,
  newId,
} from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';
import { MixerEditor } from './MixerEditor';

interface MixersPanelProps {
  mixers: Mixer[];
  ingredients: Ingredient[];
  drinks: Drink[];
  index: CostIndex;
  onChange: (next: Mixer[]) => void;
  onPdf: (mixerId: string) => void;
}

const btn =
  'inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer';

export const MixersPanel: React.FC<MixersPanelProps> = ({ mixers, ingredients, drinks, index, onChange, onPdf }) => {
  const [editing, setEditing] = useState<{ mixer: Mixer; isNew: boolean } | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const sorted = useMemo(() => [...mixers].sort((a, b) => a.name.localeCompare(b.name)), [mixers]);

  const usedBy = (id: string) => [...drinksUsing(id, drinks), ...mixersUsing(id, mixers)];

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const save = (m: Mixer) => {
    onChange(mixers.some((x) => x.id === m.id) ? mixers.map((x) => (x.id === m.id ? m : x)) : [...mixers, m]);
    setExpanded((prev) => new Set(prev).add(m.id));
    setEditing(null);
  };

  const remove = (m: Mixer) => {
    const used = usedBy(m.id);
    const msg = used.length
      ? `"${m.name}" is used in ${used.length} recipe${used.length === 1 ? '' : 's'} (${used
          .slice(0, 5)
          .map((d) => d.name)
          .join(', ')}${used.length > 5 ? '…' : ''}). Delete it anyway? They will show it as missing.`
      : `Delete "${m.name}" and its SOP?`;
    if (!window.confirm(msg)) return;
    onChange(mixers.filter((x) => x.id !== m.id));
  };

  const duplicate = (m: Mixer) => {
    const names = new Set([...mixers, ...ingredients].map((x) => x.name.toLowerCase()));
    let name = `${m.name} (copy)`;
    for (let n = 2; names.has(name.toLowerCase()); n++) name = `${m.name} (copy ${n})`;
    setEditing({ mixer: { ...m, id: newId('mix'), name }, isNew: true });
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="House-made mixers">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">House-made mixers</h3>
          </div>
          <p className="mt-0.5 text-[11px] text-slate-500">
            Batch recipes made in house. Their cost is worked out from the ingredient prices, so a price change updates
            the mixer and every drink that uses it.
          </p>
        </div>
        <div className="flex gap-2">
          {mixers.length > 0 && (
            <button
              type="button"
              className={btn}
              onClick={() =>
                setExpanded((prev) => (prev.size >= mixers.length ? new Set() : new Set(mixers.map((m) => m.id))))
              }
            >
              {expanded.size >= mixers.length ? 'Collapse all' : 'Expand all'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setEditing({ mixer: emptyMixer(), isNew: true })}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" /> Add mixer
          </button>
        </div>
      </div>

      {mixers.length === 0 ? (
        <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
          No mixers yet. Click <strong>Add mixer</strong> to key in a batch recipe such as simple syrup.
        </p>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <div>
            <div className="hidden grid-cols-12 gap-2 bg-slate-100 sm:grid px-3 py-2 text-[11px] font-semibold text-slate-600">
              <span className="col-span-4">Mixer</span>
              <span className="col-span-2 text-right">Batch yield</span>
              <span className="col-span-2 text-right">Batch cost</span>
              <span className="col-span-2 text-right">Cost per unit</span>
              <span className="col-span-2 text-right">Used in</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {sorted.map((m) => {
                const c = costMixer(m, index);
                const open = expanded.has(m.id);
                const used = usedBy(m.id);
                return (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => toggle(m.id)}
                      aria-expanded={open}
                      className="grid w-full grid-cols-12 items-center gap-x-2 gap-y-0.5 whitespace-nowrap px-3 py-2.5 text-left text-sm hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="col-span-12 flex items-center gap-1.5 truncate font-medium text-slate-900 sm:col-span-4">
                        {open ? <ChevronDown className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
                        {m.name}
                        {c.missingCount > 0 && (
                          <span className="rounded-full bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-800">
                            missing ingredient
                          </span>
                        )}
                      </span>
                      <span className="col-span-2 text-xs tabular-nums text-slate-600 sm:col-span-2 sm:text-right sm:text-sm">
                        {formatQty(c.batchYield, m.unit)}
                      </span>
                      <span className="col-span-3 text-right text-xs tabular-nums sm:col-span-2 sm:text-sm">{formatRM(c.batchCost)}</span>
                      <span className="col-span-4 text-right text-xs font-semibold tabular-nums sm:col-span-2 sm:text-sm">
                        {formatUnitCost(c.costPerUnit, m.unit)}
                      </span>
                      <span className="col-span-3 text-right text-xs text-slate-600 sm:col-span-2" title={used.map((u) => u.name).join(', ')}>
                        {used.length ? `${used.length} recipe${used.length === 1 ? '' : 's'}` : '—'}
                      </span>
                    </button>

                    {open && (
                      <div className="space-y-4 bg-slate-50/60 px-4 pb-4 pt-1 sm:px-9">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-slate-600">
                            {[m.shelfLife && `Shelf life: ${m.shelfLife}`, used.length && `Used in: ${used.map((u) => u.name).join(', ')}`]
                              .filter(Boolean)
                              .join(' · ') || 'Not used in any drink yet'}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            <button type="button" className={btn} onClick={() => setEditing({ mixer: m, isNew: false })}>
                              <Pencil className="h-3.5 w-3.5" /> Edit
                            </button>
                            <button type="button" className={btn} onClick={() => duplicate(m)}>
                              <Copy className="h-3.5 w-3.5" /> Duplicate
                            </button>
                            <button type="button" className={btn} onClick={() => onPdf(m.id)}>
                              <FileDown className="h-3.5 w-3.5" /> PDF
                            </button>
                            <button
                              type="button"
                              className={`${btn} border-rose-200 text-rose-700 hover:bg-rose-50`}
                              onClick={() => remove(m)}
                            >
                              <Trash2 className="h-3.5 w-3.5" /> Delete
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-4 lg:grid-cols-2">
                          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                            <table className="w-full whitespace-nowrap text-xs">
                              <thead className="bg-slate-100 text-slate-600">
                                <tr>
                                  <th className="px-3 py-1.5 text-left font-semibold">Ingredient (one batch)</th>
                                  <th className="px-3 py-1.5 text-right font-semibold">Amount</th>
                                  <th className="px-3 py-1.5 text-right font-semibold">Unit cost</th>
                                  <th className="px-3 py-1.5 text-right font-semibold">Cost</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100">
                                {c.lines.map((l, i) => (
                                  <tr key={i} className={l.missing ? 'text-amber-700' : ''}>
                                    <td className="px-3 py-1.5">
                                      {l.name}
                                      {l.mixer && <span className="ml-1 text-[10px] text-indigo-600">mixer</span>}
                                    </td>
                                    <td className="px-3 py-1.5 text-right tabular-nums">{formatQty(l.quantity, l.unit)}</td>
                                    <td className="px-3 py-1.5 text-right tabular-nums text-slate-500">
                                      {l.missing ? '—' : formatUnitCost(l.costPerUnit, l.unit)}
                                    </td>
                                    <td className="px-3 py-1.5 text-right tabular-nums">{formatRM(l.cost)}</td>
                                  </tr>
                                ))}
                                {c.lines.length === 0 && (
                                  <tr>
                                    <td colSpan={4} className="px-3 py-3 text-center text-slate-400">
                                      No ingredients yet
                                    </td>
                                  </tr>
                                )}
                              </tbody>
                              <tfoot className="bg-slate-50 font-semibold">
                                <tr>
                                  <td className="px-3 py-1.5" colSpan={3}>
                                    Batch cost ({formatQty(c.batchYield, m.unit)})
                                  </td>
                                  <td className="px-3 py-1.5 text-right tabular-nums">{formatRM(c.batchCost)}</td>
                                </tr>
                                <tr>
                                  <td className="px-3 py-1.5" colSpan={3}>
                                    Cost per {m.unit}
                                  </td>
                                  <td className="px-3 py-1.5 text-right tabular-nums">
                                    {formatUnitCost(c.costPerUnit, m.unit)}
                                  </td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <h4 className="mb-1 text-xs font-semibold text-slate-900">Method (SOP)</h4>
                              {m.steps.length ? (
                                <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-700">
                                  {m.steps.map((s, i) => (
                                    <li key={i}>{s}</li>
                                  ))}
                                </ol>
                              ) : (
                                <p className="text-xs text-slate-400">No steps yet</p>
                              )}
                            </div>
                            {m.notes && (
                              <div>
                                <h4 className="mb-1 text-xs font-semibold text-slate-900">Notes</h4>
                                <p className="whitespace-pre-line text-xs text-slate-700">{m.notes}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}

      {editing && (
        <MixerEditor
          mixer={editing.mixer}
          isNew={editing.isNew}
          ingredients={ingredients}
          mixers={mixers}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
};
