import React, { useMemo, useState } from 'react';
import { Package, Pencil, Plus, Trash2, X } from 'lucide-react';
import type { Drink, Ingredient, IngredientUnit, Mixer } from '../../utils/drinkCosting';
import {
  INGREDIENT_UNITS,
  UNIT_LABEL,
  costPerUnit,
  drinksUsing,
  mixersUsing,
  formatUnitCost,
  newId,
  usableYield,
} from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';

interface IngredientsPanelProps {
  ingredients: Ingredient[];
  drinks: Drink[];
  mixers: Mixer[];
  onChange: (next: Ingredient[]) => void;
}

interface FormState {
  name: string;
  unit: IngredientUnit;
  packSize: string;
  packPrice: string;
  yieldPct: string;
  supplier: string;
  notes: string;
}

const EMPTY_FORM: FormState = {
  name: '',
  unit: 'ml',
  packSize: '',
  packPrice: '',
  yieldPct: '100',
  supplier: '',
  notes: '',
};

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500';

export const IngredientsPanel: React.FC<IngredientsPanelProps> = ({ ingredients, drinks, mixers, onChange }) => {
  const [form, setFormState] = useState<FormState>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const setForm = (next: FormState) => {
    setFormState(next);
    setError('');
  };
  const [query, setQuery] = useState('');

  const sorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...ingredients]
      .filter(
        (i) =>
          !q ||
          i.name.toLowerCase().includes(q) ||
          (i.supplier ?? '').toLowerCase().includes(q) ||
          (i.notes ?? '').toLowerCase().includes(q)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [ingredients, query]);

  const packSize = Number(form.packSize);
  const packPrice = Number(form.packPrice);
  const yieldNum = form.yieldPct.trim() === '' ? 100 : Number(form.yieldPct);
  const preview =
    packSize > 0 && packPrice >= 0 && form.packPrice !== '' && yieldNum > 0 && yieldNum <= 100
      ? packPrice / (packSize * (yieldNum / 100))
      : null;

  const reset = () => {
    setFormState(EMPTY_FORM);
    setEditingId(null);
    setError('');
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    if (!name) return setError('Enter the ingredient name.');
    if (!(packSize > 0)) return setError('Enter how much is in one pack (more than 0).');
    if (form.packPrice === '' || !(packPrice >= 0)) return setError('Enter the price of one pack.');
    if (!(yieldNum > 0 && yieldNum <= 100)) return setError('Usable yield must be between 1 and 100%.');
    const clash = ingredients.find(
      (i) => i.id !== editingId && i.name.toLowerCase() === name.toLowerCase()
    );
    if (clash) return setError(`"${clash.name}" is already in the list.`);
    const mixerClash = mixers.find((m) => m.name.toLowerCase() === name.toLowerCase());
    if (mixerClash) return setError(`"${mixerClash.name}" is a house-made mixer. Use a different name.`);

    const item: Ingredient = {
      id: editingId ?? newId('ing'),
      name,
      unit: form.unit,
      packSize,
      packPrice,
      yieldPct: yieldNum < 100 ? yieldNum / 100 : undefined,
      supplier: form.supplier.trim() || undefined,
      notes: form.notes.trim() || undefined,
    };
    onChange(editingId ? ingredients.map((i) => (i.id === editingId ? item : i)) : [...ingredients, item]);
    reset();
  };

  const startEdit = (i: Ingredient) => {
    setEditingId(i.id);
    setForm({
      name: i.name,
      unit: i.unit,
      packSize: String(i.packSize),
      packPrice: String(i.packPrice),
      yieldPct: String(Math.round(usableYield(i) * 1000) / 10),
      supplier: i.supplier ?? '',
      notes: i.notes ?? '',
    });
  };

  const usedLabel = (id: string) => {
    const d = drinksUsing(id, drinks).length;
    const m = mixersUsing(id, mixers).length;
    return [d && `${d} drink${d === 1 ? '' : 's'}`, m && `${m} mixer${m === 1 ? '' : 's'}`].filter(Boolean).join(', ');
  };

  const remove = (i: Ingredient) => {
    const used = [...drinksUsing(i.id, drinks), ...mixersUsing(i.id, mixers)];
    const msg = used.length
      ? `"${i.name}" is used in ${usedLabel(i.id)} (${used
          .slice(0, 5)
          .map((d) => d.name)
          .join(', ')}${used.length > 5 ? '…' : ''}). Delete it anyway? They will show it as missing.`
      : `Delete "${i.name}"?`;
    if (!window.confirm(msg)) return;
    onChange(ingredients.filter((x) => x.id !== i.id));
    if (editingId === i.id) reset();
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-slate-600" />
          <h3 className="text-sm font-semibold text-slate-900">Ingredients & Purchase Prices</h3>
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
            {ingredients.length}
          </span>
        </div>
        <p className="text-[11px] text-slate-500">
          Enter what you pay for one bottle, pack or piece. Every drink using it is re-costed automatically.
        </p>
      </div>

      <form onSubmit={submit} className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-12">
        <label className="col-span-2 sm:col-span-3">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">Ingredient</span>
          <input
            className={inputCls}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Gin (Bombay Sapphire)"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">Measured in</span>
          <select
            className={inputCls}
            value={form.unit}
            onChange={(e) => setForm({ ...form, unit: e.target.value as IngredientUnit })}
          >
            {INGREDIENT_UNITS.map((u) => (
              <option key={u} value={u}>
                {u === 'pc' ? 'pieces' : u}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">
            Pack size ({form.unit === 'pc' ? 'pcs' : form.unit})
          </span>
          <input
            className={inputCls}
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={form.packSize}
            onChange={(e) => setForm({ ...form, packSize: e.target.value })}
            placeholder={form.unit === 'ml' ? '700' : form.unit === 'g' ? '1000' : '1'}
          />
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">Pack price (RM)</span>
          <input
            className={inputCls}
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={form.packPrice}
            onChange={(e) => setForm({ ...form, packPrice: e.target.value })}
            placeholder="120.00"
          />
        </label>
        <label className="col-span-2 sm:col-span-3">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">Supplier (optional)</span>
          <input
            className={inputCls}
            value={form.supplier}
            onChange={(e) => setForm({ ...form, supplier: e.target.value })}
          />
        </label>
        <label className="sm:col-span-2">
          <span
            className="mb-1 block text-[11px] font-medium text-slate-600"
            title="The share of the pack you can actually use, e.g. 35 if a lemon gives 35% of its weight as juice"
          >
            Usable yield (%)
          </span>
          <input
            className={inputCls}
            type="number"
            min="1"
            max="100"
            step="any"
            inputMode="decimal"
            value={form.yieldPct}
            onChange={(e) => setForm({ ...form, yieldPct: e.target.value })}
          />
        </label>
        <label className="sm:col-span-10">
          <span className="mb-1 block text-[11px] font-medium text-slate-600">Notes (optional)</span>
          <input
            className={inputCls}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="e.g. 1 tbsp ≈ 10 g, or pack size to confirm with supplier"
          />
        </label>
        <div className="col-span-2 flex flex-wrap items-center justify-between gap-2 sm:col-span-12">
          <span className="text-xs text-slate-600">
            {preview != null ? (
              <>
                Cost: <strong className="tabular-nums">{formatUnitCost(preview, form.unit)}</strong>
              </>
            ) : (
              'Cost per ml / g / piece appears here.'
            )}
            {error && <span className="ml-3 font-medium text-rose-600">{error}</span>}
          </span>
          <div className="flex gap-2">
            {editingId && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" /> Cancel
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
            >
              {editingId ? <Pencil className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              {editingId ? 'Save changes' : 'Add ingredient'}
            </button>
          </div>
        </div>
      </form>

      {ingredients.length > 0 && (
        <>
          {ingredients.length > 8 && (
            <input
              className={`${inputCls} mt-3 max-w-xs`}
              placeholder="Search ingredients…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          )}
          <div className="mt-3 max-h-96 overflow-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[640px] whitespace-nowrap text-left text-xs">
              <thead className="sticky top-0 bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-3 py-2 font-semibold">Ingredient</th>
                  <th className="px-3 py-2 text-right font-semibold">Pack</th>
                  <th className="px-3 py-2 text-right font-semibold">Pack price</th>
                  <th className="px-3 py-2 text-right font-semibold">Yield</th>
                  <th className="px-3 py-2 text-right font-semibold">Cost per unit</th>
                  <th className="px-3 py-2 font-semibold">Supplier</th>
                  <th className="px-3 py-2 text-right font-semibold">Used in</th>
                  <th className="px-3 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sorted.map((i) => {
                  const used = usedLabel(i.id);
                  return (
                    <tr key={i.id} className={editingId === i.id ? 'bg-indigo-50' : 'hover:bg-slate-50'}>
                      <td className="max-w-[22rem] px-3 py-1.5">
                        <div className="font-medium text-slate-900">{i.name}</div>
                        {i.notes && (
                          <div className="truncate text-[10px] text-slate-500" title={i.notes}>
                            {i.notes}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-1.5 text-right tabular-nums">
                        {i.packSize} {i.unit === 'pc' ? (i.packSize === 1 ? 'pc' : 'pcs') : UNIT_LABEL[i.unit]}
                      </td>
                      <td className="px-3 py-1.5 text-right tabular-nums">{formatRM(i.packPrice)}</td>
                      <td className="px-3 py-1.5 text-right tabular-nums text-slate-600">
                        {usableYield(i) < 1 ? `${Math.round(usableYield(i) * 1000) / 10}%` : '—'}
                      </td>
                      <td className="px-3 py-1.5 text-right tabular-nums">
                        {formatUnitCost(costPerUnit(i), i.unit)}
                      </td>
                      <td className="px-3 py-1.5 text-slate-600">{i.supplier || '—'}</td>
                      <td className="px-3 py-1.5 text-right tabular-nums text-slate-600">
                        {used || '—'}
                      </td>
                      <td className="whitespace-nowrap px-3 py-1.5 text-right">
                        <button
                          type="button"
                          aria-label={`Edit ${i.name}`}
                          onClick={() => startEdit(i)}
                          className="rounded p-1 text-slate-500 hover:bg-slate-200 hover:text-slate-900 cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Delete ${i.name}`}
                          onClick={() => remove(i)}
                          className="rounded p-1 text-slate-500 hover:bg-rose-100 hover:text-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
};
