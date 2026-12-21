import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, FileDown, X } from 'lucide-react';
import type { Drink } from '../../utils/drinkCosting';
import type { PdfOptions, PriceListOption } from '../../utils/drinkPdf';

interface DownloadPdfDialogProps {
  drinks: Drink[];
  /** How many ingredients are in the list, for the page estimate */
  ingredientCount: number;
  /** Drinks ticked when the window opens */
  initialSelection: string[];
  onDownload: (options: PdfOptions) => void;
  onClose: () => void;
}

const UNCATEGORISED = 'No category';

function indeterminateRef(checked: boolean, some: boolean) {
  return (el: HTMLInputElement | null) => {
    if (el) el.indeterminate = some && !checked;
  };
}

const CategoryBox: React.FC<{ checked: boolean; some: boolean; label: string; onChange: () => void }> = ({
  checked,
  some,
  label,
  onChange,
}) => (
  <input
    ref={indeterminateRef(checked, some)}
    type="checkbox"
    className="h-4 w-4 cursor-pointer accent-indigo-600"
    checked={checked}
    onChange={onChange}
    aria-label={label}
  />
);

export const DownloadPdfDialog: React.FC<DownloadPdfDialogProps> = ({
  drinks,
  ingredientCount,
  initialSelection,
  onDownload,
  onClose,
}) => {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(initialSelection));
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [summary, setSummary] = useState(true);
  const [priceList, setPriceList] = useState<PriceListOption>('used');

  const groups = useMemo(() => {
    const map = new Map<string, Drink[]>();
    for (const d of [...drinks].sort((a, b) => a.name.localeCompare(b.name))) {
      const key = d.category || UNCATEGORISED;
      map.set(key, [...(map.get(key) ?? []), d]);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [drinks]);

  const toggleDrink = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleCategory = (list: Drink[]) =>
    setSelected((prev) => {
      const next = new Set(prev);
      const all = list.every((d) => next.has(d.id));
      for (const d of list) {
        if (all) next.delete(d.id);
        else next.add(d.id);
      }
      return next;
    });

  const toggleOpen = (cat: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });

  const count = selected.size;
  const fullCategories = groups.filter(([, list]) => list.every((d) => selected.has(d.id))).map(([c]) => c);
  const onlyWholeCategories =
    fullCategories.length > 0 &&
    fullCategories.reduce((n, c) => n + (groups.find(([g]) => g === c)?.[1].length ?? 0), 0) === count;
  const label = count === drinks.length ? undefined : onlyWholeCategories ? fullCategories.join(' ') : undefined;
  const usedIngredients = new Set(
    drinks.filter((d) => selected.has(d.id)).flatMap((d) => d.lines.map((l) => l.ingredientId))
  ).size;
  const listed = priceList === 'all' ? ingredientCount : priceList === 'used' ? usedIngredients : 0;
  // About 30 rows fit on a page of the summary or price list
  const pages = (summary && count > 0 ? Math.ceil(count / 30) : 0) + count + Math.ceil(listed / 30);

  const download = () =>
    onDownload({
      drinkIds: drinks.filter((d) => selected.has(d.id)).map((d) => d.id),
      summary,
      priceList,
      label,
    });

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Download PDF"
    >
      <div className="my-6 w-full max-w-xl rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <h3 className="text-base font-semibold text-slate-900">Download PDF</h3>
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
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">Drinks to include</span>
              <span className="flex gap-3 text-xs">
                <button
                  type="button"
                  className="font-medium text-indigo-700 hover:underline cursor-pointer"
                  onClick={() => setSelected(new Set(drinks.map((d) => d.id)))}
                >
                  Select all
                </button>
                <button
                  type="button"
                  className="font-medium text-slate-600 hover:underline cursor-pointer"
                  onClick={() => setSelected(new Set())}
                >
                  Clear
                </button>
              </span>
            </div>
            <p className="mb-2 text-[11px] text-slate-500">
              Tick a category for all its drinks, or open it to pick single drinks.
            </p>
            <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200">
              {groups.map(([cat, list]) => {
                const n = list.filter((d) => selected.has(d.id)).length;
                const isOpen = open.has(cat);
                return (
                  <li key={cat}>
                    <div className="flex items-center gap-2 px-3 py-2">
                      <CategoryBox
                        checked={n === list.length}
                        some={n > 0}
                        label={`All ${cat}`}
                        onChange={() => toggleCategory(list)}
                      />
                      <button
                        type="button"
                        onClick={() => toggleOpen(cat)}
                        aria-expanded={isOpen}
                        className="flex flex-1 items-center justify-between gap-2 text-left text-sm cursor-pointer"
                      >
                        <span className="flex items-center gap-1 font-medium text-slate-900">
                          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                          {cat}
                        </span>
                        <span className="text-xs tabular-nums text-slate-500">
                          {n} of {list.length}
                        </span>
                      </button>
                    </div>
                    {isOpen && (
                      <ul className="pb-2 pl-11 pr-3">
                        {list.map((d) => (
                          <li key={d.id}>
                            <label className="flex cursor-pointer items-center gap-2 py-1 text-sm text-slate-700">
                              <input
                                type="checkbox"
                                className="h-4 w-4 cursor-pointer accent-indigo-600"
                                checked={selected.has(d.id)}
                                onChange={() => toggleDrink(d.id)}
                              />
                              {d.name}
                            </label>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3">
            <span className="text-sm font-semibold text-slate-900">Also include</span>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                className="h-4 w-4 cursor-pointer accent-indigo-600"
                checked={summary}
                onChange={(e) => setSummary(e.target.checked)}
              />
              Costing summary table at the start
            </label>
            <fieldset>
              <legend className="mb-1 text-sm text-slate-700">Ingredient price list at the end</legend>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pl-1">
                {(
                  [
                    ['used', 'Only what these drinks use'],
                    ['all', 'All ingredients'],
                    ['none', 'None'],
                  ] as const
                ).map(([value, text]) => (
                  <label key={value} className="flex cursor-pointer items-center gap-1.5 text-sm text-slate-700">
                    <input
                      type="radio"
                      name="price-list"
                      className="h-4 w-4 cursor-pointer accent-indigo-600"
                      checked={priceList === value}
                      onChange={() => setPriceList(value)}
                    />
                    {text}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-200 px-5 py-3">
          <span className="text-xs text-slate-600">
            {count === 0 ? 'Tick at least one drink.' : `${count} drink${count === 1 ? '' : 's'} · about ${pages} page${pages === 1 ? '' : 's'}`}
          </span>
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
              disabled={count === 0}
              onClick={download}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileDown className="h-4 w-4" /> Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
