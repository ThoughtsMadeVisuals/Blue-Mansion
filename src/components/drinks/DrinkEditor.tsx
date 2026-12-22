import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { Drink, Ingredient, Mixer } from '../../utils/drinkCosting';
import { costDrink, costIndex, formatPct } from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';
import type { LineDraft } from './RecipeLinesField';
import { RecipeLinesField, fromLineDrafts, inputCls, labelCls, toLineDrafts } from './RecipeLinesField';

interface DrinkEditorProps {
  drink: Drink;
  isNew: boolean;
  ingredients: Ingredient[];
  mixers: Mixer[];
  categories: string[];
  existingNames: string[];
  targetCostPct: number;
  onSave: (drink: Drink) => void;
  onClose: () => void;
}

export const DrinkEditor: React.FC<DrinkEditorProps> = ({
  drink,
  isNew,
  ingredients,
  mixers,
  categories,
  existingNames,
  targetCostPct,
  onSave,
  onClose,
}) => {
  const [name, setName] = useState(drink.name);
  const [category, setCategory] = useState(drink.category);
  const [glassware, setGlassware] = useState(drink.glassware);
  const [garnish, setGarnish] = useState(drink.garnish);
  const [price, setPrice] = useState(drink.sellingPrice ? String(drink.sellingPrice) : '');
  const [target, setTarget] = useState(
    drink.targetCostPct ? String(Math.round(drink.targetCostPct * 1000) / 10) : ''
  );
  const [lines, setLines] = useState<LineDraft[]>(() => toLineDrafts(drink.lines));
  const [steps, setSteps] = useState(drink.steps.join('\n'));
  const [notes, setNotes] = useState(drink.notes);
  const [error, setError] = useState('');

  const index = useMemo(() => costIndex(ingredients, mixers), [ingredients, mixers]);

  const draft: Drink = {
    ...drink,
    name: name.trim(),
    category: category.trim(),
    glassware: glassware.trim(),
    garnish: garnish.trim(),
    sellingPrice: Number(price) > 0 ? Number(price) : 0,
    targetCostPct: Number(target) > 0 && Number(target) < 100 ? Number(target) / 100 : undefined,
    lines: fromLineDrafts(lines),
    steps: steps
      .split('\n')
      .map((s) => s.replace(/^\s*\d+[.)]\s*/, '').trim())
      .filter(Boolean),
    notes: notes.trim(),
  };
  const costing = costDrink(draft, index);
  const effectiveTarget = draft.targetCostPct ?? targetCostPct;
  const over = costing.costPct != null && costing.costPct > effectiveTarget;

  const save = () => {
    if (!draft.name) return setError('Enter the drink name.');
    if (existingNames.some((n) => n.toLowerCase() === draft.name.toLowerCase())) {
      return setError(`A drink called "${draft.name}" already exists.`);
    }
    if (lines.some((l) => l.ingredientId && (!Number.isFinite(Number(l.quantity)) || Number(l.quantity) === 0))) {
      return setError('Every ingredient line needs an amount (use a minus amount to take something out, e.g. −200 ml milk).');
    }
    if (target.trim() !== '' && !(Number(target) > 0 && Number(target) < 100)) {
      return setError('Target cost % must be between 1 and 99, or left empty.');
    }
    onSave(draft);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? 'Add drink' : `Edit ${drink.name}`}
    >
      <div className="my-6 w-full max-w-3xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <h3 className="text-base font-semibold text-slate-900">{isNew ? 'Add drink' : `Edit ${drink.name}`}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="rounded p-1 text-slate-500 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-5 px-5 py-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <label className="col-span-2">
              <span className={labelCls}>Drink name</span>
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
            </label>
            <label>
              <span className={labelCls}>Category</span>
              <input
                className={inputCls}
                list="drink-categories"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Cocktail"
              />
              <datalist id="drink-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </label>
            <label>
              <span className={labelCls}>Selling price (RM, before SST & SC)</span>
              <input
                className={inputCls}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <label>
              <span className={labelCls}>Glassware</span>
              <input
                className={inputCls}
                value={glassware}
                onChange={(e) => setGlassware(e.target.value)}
                placeholder="Coupe"
              />
            </label>
            <label className="col-span-2">
              <span className={labelCls}>Garnish</span>
              <input
                className={inputCls}
                value={garnish}
                onChange={(e) => setGarnish(e.target.value)}
                placeholder="Orange peel"
              />
            </label>
            <label>
              <span className={labelCls}>Target cost % (optional)</span>
              <input
                className={inputCls}
                type="number"
                min="1"
                max="99"
                step="any"
                inputMode="decimal"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                placeholder={`${Math.round(targetCostPct * 100)} (default)`}
              />
            </label>
          </div>

          <RecipeLinesField
            title="Recipe (per drink)"
            lines={lines}
            onChange={setLines}
            index={index}
            ingredients={ingredients}
            mixers={mixers}
          />

          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-center sm:grid-cols-4">
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Cost per drink</div>
              <div className="text-base font-bold tabular-nums">{formatRM(costing.totalCost)}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Selling price</div>
              <div className="text-base font-bold tabular-nums">
                {costing.sellingPrice > 0 ? formatRM(costing.sellingPrice) : '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">
                Cost % <span className="normal-case">(target {formatPct(effectiveTarget)})</span>
              </div>
              <div className={`text-base font-bold tabular-nums ${over ? 'text-rose-600' : 'text-emerald-700'}`}>
                {formatPct(costing.costPct)}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Gross profit</div>
              <div className="text-base font-bold tabular-nums">
                {costing.sellingPrice > 0 ? formatRM(costing.grossProfit) : '—'}
              </div>
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-slate-900">Method (SOP)</span>
            <span className="mb-1 block text-[11px] text-slate-500">One step per line. Numbers are added for you.</span>
            <textarea
              className={`${inputCls} min-h-32`}
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder={'Chill the coupe with ice\nAdd all ingredients to a shaker with ice\nShake hard for 10 seconds\nDouble strain into the chilled coupe\nExpress the orange peel and garnish'}
            />
          </label>

          <label className="block">
            <span className={labelCls}>Notes (optional)</span>
            <textarea
              className={`${inputCls} min-h-16`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Batching, allergens, presentation tips…"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
          <span className="text-xs font-medium text-rose-600">{error}</span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={save}
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer"
            >
              {isNew ? 'Add drink' : 'Save drink'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
