import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { CostIndex, Ingredient, Mixer, RecipeLine } from '../../utils/drinkCosting';
import { formatUnitCost } from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';

export interface LineDraft {
  key: number;
  ingredientId: string;
  quantity: string;
}

let lineSeq = 0;
export const newLineDraft = (ingredientId = '', quantity = ''): LineDraft => ({
  key: ++lineSeq,
  ingredientId,
  quantity,
});

export const toLineDrafts = (lines: RecipeLine[]): LineDraft[] =>
  lines.length ? lines.map((l) => newLineDraft(l.ingredientId, String(l.quantity))) : [newLineDraft()];

export const fromLineDrafts = (lines: LineDraft[]): RecipeLine[] =>
  lines.filter((l) => l.ingredientId).map((l) => ({ ingredientId: l.ingredientId, quantity: Number(l.quantity) || 0 }));

export const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500';
export const labelCls = 'mb-1 block text-[11px] font-medium text-slate-600';

interface RecipeLinesFieldProps {
  title: string;
  lines: LineDraft[];
  onChange: (next: LineDraft[]) => void;
  index: CostIndex;
  ingredients: Ingredient[];
  /** Mixers that may be picked (a mixer cannot pick itself) */
  mixers: Mixer[];
}

/** The ingredient lines of a drink or mixer recipe, with each line's cost */
export const RecipeLinesField: React.FC<RecipeLinesFieldProps> = ({
  title,
  lines,
  onChange,
  index,
  ingredients,
  mixers,
}) => {
  const sortedIngredients = [...ingredients].sort((a, b) => a.name.localeCompare(b.name));
  const sortedMixers = [...mixers].sort((a, b) => a.name.localeCompare(b.name));
  const update = (key: number, patch: Partial<LineDraft>) =>
    onChange(lines.map((l) => (l.key === key ? { ...l, ...patch } : l)));

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-sm font-semibold text-slate-900">{title}</span>
        {ingredients.length === 0 && mixers.length === 0 && (
          <span className="text-xs text-amber-700">Add ingredients in the list first, then pick them here.</span>
        )}
      </div>
      <div className="space-y-2">
        {lines.map((l) => {
          const src = index.get(l.ingredientId);
          const qty = Number(l.quantity) || 0;
          return (
            <div key={l.key} className="grid grid-cols-12 items-center gap-2">
              <select
                className={`${inputCls} col-span-12 sm:col-span-6`}
                value={l.ingredientId}
                onChange={(e) => update(l.key, { ingredientId: e.target.value })}
                aria-label="Ingredient"
              >
                <option value="">Choose ingredient…</option>
                {l.ingredientId && !src && <option value={l.ingredientId}>Missing ingredient (deleted)</option>}
                {sortedMixers.length > 0 ? (
                  <>
                    <optgroup label="House-made mixers">
                      {sortedMixers.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Ingredients">
                      {sortedIngredients.map((i) => (
                        <option key={i.id} value={i.id}>
                          {i.name}
                        </option>
                      ))}
                    </optgroup>
                  </>
                ) : (
                  sortedIngredients.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name}
                    </option>
                  ))
                )}
              </select>
              <div className="col-span-5 flex items-center gap-1.5 sm:col-span-2">
                <input
                  className={inputCls}
                  type="number"
                  step="any"
                  inputMode="decimal"
                  value={l.quantity}
                  onChange={(e) => update(l.key, { quantity: e.target.value })}
                  aria-label="Amount"
                />
                <span className="w-6 text-xs text-slate-500">{src?.unit ?? ''}</span>
              </div>
              <span className="col-span-5 text-right text-xs tabular-nums text-slate-500 sm:col-span-3">
                {src ? (
                  <>
                    {formatUnitCost(src.costPerUnit, src.unit)} ·{' '}
                    <strong className="text-slate-900">{formatRM(qty * src.costPerUnit)}</strong>
                  </>
                ) : (
                  '—'
                )}
              </span>
              <button
                type="button"
                aria-label="Remove line"
                onClick={() => onChange(lines.filter((x) => x.key !== l.key))}
                className="col-span-2 justify-self-end rounded p-1 text-slate-500 hover:bg-rose-100 hover:text-rose-700 cursor-pointer sm:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => onChange([...lines, newLineDraft()])}
        className="mt-2 inline-flex items-center gap-1 rounded-lg border border-dashed border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" /> Add ingredient line
      </button>
    </div>
  );
};
