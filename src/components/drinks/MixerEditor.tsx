import React, { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { Ingredient, Mixer } from '../../utils/drinkCosting';
import { costIndex, costMixer, formatQty, formatUnitCost } from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';
import type { LineDraft } from './RecipeLinesField';
import { RecipeLinesField, fromLineDrafts, inputCls, labelCls, toLineDrafts } from './RecipeLinesField';

interface MixerEditorProps {
  mixer: Mixer;
  isNew: boolean;
  ingredients: Ingredient[];
  mixers: Mixer[];
  onSave: (mixer: Mixer) => void;
  onClose: () => void;
}

export const MixerEditor: React.FC<MixerEditorProps> = ({ mixer, isNew, ingredients, mixers, onSave, onClose }) => {
  const [name, setName] = useState(mixer.name);
  const [unit, setUnit] = useState<Mixer['unit']>(mixer.unit);
  const [batchYield, setBatchYield] = useState(mixer.batchYield > 0 ? String(mixer.batchYield) : '');
  const [shelfLife, setShelfLife] = useState(mixer.shelfLife);
  const [lines, setLines] = useState<LineDraft[]>(() => toLineDrafts(mixer.lines));
  const [steps, setSteps] = useState(mixer.steps.join('\n'));
  const [notes, setNotes] = useState(mixer.notes);
  const [error, setError] = useState('');

  const draft: Mixer = {
    ...mixer,
    name: name.trim(),
    unit,
    batchYield: Number(batchYield) > 0 ? Number(batchYield) : 0,
    shelfLife: shelfLife.trim(),
    lines: fromLineDrafts(lines),
    steps: steps
      .split('\n')
      .map((s) => s.replace(/^\s*\d+[.)]\s*/, '').trim())
      .filter(Boolean),
    notes: notes.trim(),
  };
  const others = useMemo(() => mixers.filter((m) => m.id !== mixer.id), [mixers, mixer.id]);
  const allMixers = [...others, draft];
  const index = costIndex(ingredients, allMixers);
  const costing = costMixer(draft, index);
  const sumOfAmounts = draft.lines.reduce((s, l) => s + l.quantity, 0);

  const save = () => {
    if (!draft.name) return setError('Enter the mixer name.');
    const lower = draft.name.toLowerCase();
    if (others.some((m) => m.name.toLowerCase() === lower)) {
      return setError(`A mixer called "${draft.name}" already exists.`);
    }
    if (ingredients.some((i) => i.name.toLowerCase() === lower)) {
      return setError(`"${draft.name}" is already an ingredient. Use a different name, or delete the ingredient first.`);
    }
    if (lines.some((l) => l.ingredientId && !(Number(l.quantity) > 0))) {
      return setError('Every ingredient line needs an amount above 0.');
    }
    if (batchYield.trim() !== '' && !(Number(batchYield) > 0)) {
      return setError('Batch yield must be more than 0, or left empty to use the sum of the amounts.');
    }
    if (costing.circular) return setError('This mixer ends up containing itself through another mixer. Take that line out.');
    onSave(draft);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isNew ? 'Add mixer' : `Edit ${mixer.name}`}
    >
      <div className="my-6 w-full max-w-3xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <h3 className="text-base font-semibold text-slate-900">{isNew ? 'Add mixer' : `Edit ${mixer.name}`}</h3>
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
              <span className={labelCls}>Mixer name</span>
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoFocus />
            </label>
            <label>
              <span className={labelCls}>Measured in</span>
              <select className={inputCls} value={unit} onChange={(e) => setUnit(e.target.value as Mixer['unit'])}>
                <option value="ml">ml</option>
                <option value="g">g</option>
              </select>
            </label>
            <label>
              <span className={labelCls}>Batch yield ({unit}, optional)</span>
              <input
                className={inputCls}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                value={batchYield}
                onChange={(e) => setBatchYield(e.target.value)}
                placeholder={sumOfAmounts > 0 ? `${formatQty(sumOfAmounts, '')} (sum)` : 'Sum of amounts'}
              />
            </label>
            <label className="col-span-2 sm:col-span-4">
              <span className={labelCls}>Shelf life &amp; storage</span>
              <input
                className={inputCls}
                value={shelfLife}
                onChange={(e) => setShelfLife(e.target.value)}
                placeholder="3 days, chilled"
              />
            </label>
          </div>

          <RecipeLinesField
            title="Recipe (one batch)"
            lines={lines}
            onChange={setLines}
            index={index}
            ingredients={ingredients}
            mixers={others}
          />

          <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center">
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Batch cost</div>
              <div className="text-base font-bold tabular-nums">{formatRM(costing.batchCost)}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Batch yield</div>
              <div className="text-base font-bold tabular-nums">
                {costing.batchYield > 0 ? formatQty(costing.batchYield, unit) : '—'}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-wide text-slate-500">Cost per {unit}</div>
              <div className="text-base font-bold tabular-nums">
                {costing.batchYield > 0 ? formatUnitCost(costing.costPerUnit, unit) : '—'}
              </div>
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-slate-900">Method (SOP)</span>
            <span className="mb-1 block text-[11px] text-slate-500">One step per line. Numbers are added for you.</span>
            <textarea
              className={`${inputCls} min-h-28`}
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              placeholder={'Dissolve the sugar in hot water\nCool to room temperature\nBottle, label with the date and chill'}
            />
          </label>

          <label className="block">
            <span className={labelCls}>Notes (optional)</span>
            <textarea
              className={`${inputCls} min-h-16`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Allergens, container, who preps it…"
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
              {isNew ? 'Add mixer' : 'Save mixer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
