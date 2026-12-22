import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  FileDown,
  ListPlus,
  Martini,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Drink, DrinkBook } from '../../utils/drinkCosting';
import {
  costDrink,
  costIndex,
  emptyDrink,
  formatPct,
  formatQty,
  formatUnitCost,
  hasSavedDrinkBook,
  isOverTarget,
  loadDrinkBook,
  mergeBooks,
  newId,
  removeRetired,
  sanitizeBook,
  saveDrinkBook,
  targetFor,
  upgradeHouseMixers,
} from '../../utils/drinkCosting';
import { formatRM } from '../../utils/formatters';
import { IngredientsPanel } from './IngredientsPanel';
import { DrinkEditor } from './DrinkEditor';
import { MixersPanel } from './MixersPanel';
import { DownloadPdfDialog } from './DownloadPdfDialog';
import type { PdfOptions } from '../../utils/drinkPdf';

interface DrinksSopPageProps {
  onNotice: (tone: 'error' | 'warning' | 'info', text: string) => void;
}

const btn =
  'inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50';

export const DrinksSopPage: React.FC<DrinksSopPageProps> = ({ onNotice }) => {
  const [book, setBook] = useState<DrinkBook>(() => loadDrinkBook());
  const [pdfOpen, setPdfOpen] = useState(false);
  const [editing, setEditing] = useState<{ drink: Drink; isNew: boolean } | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [targetInput, setTargetInput] = useState(() => String(Math.round(book.targetCostPct * 100)));
  const restoreRef = useRef<HTMLInputElement>(null);
  const warnedRef = useRef(false);
  // First visit (or nothing keyed in yet): start from the Blue Mansion menu drinks
  const [loadingMenu, setLoadingMenu] = useState(
    () => !hasSavedDrinkBook() || (book.drinks.length === 0 && book.ingredients.length === 0 && book.mixers.length === 0)
  );

  useEffect(() => {
    if (!loadingMenu) return;
    let active = true;
    import('../../data/blueMansionDrinks')
      .then(({ BLUE_MANSION_DRINKS }) => {
        if (!active) return;
        setBook(sanitizeBook(BLUE_MANSION_DRINKS));
        onNotice(
          'info',
          `Loaded the ${BLUE_MANSION_DRINKS.drinks.length} Blue Mansion menu drinks, ${BLUE_MANSION_DRINKS.mixers.length} house-made mixers and ${BLUE_MANSION_DRINKS.ingredients.length} ingredients from the drinks costing workbook (prices from the September 2026 inventory). Edit anything below.`
        );
      })
      .catch(() => onNotice('error', 'Could not load the Blue Mansion menu drinks.'))
      .finally(() => active && setLoadingMenu(false));
    return () => {
      active = false;
    };
  }, [loadingMenu, onNotice]);

  // Lists saved before the bottled drinks were taken off the menu still hold them
  const cleanedRef = useRef(false);
  useEffect(() => {
    if (loadingMenu || cleanedRef.current) return;
    cleanedRef.current = true;
    const imported = book.drinks.some((d) => d.id.startsWith('drk_'));
    // Mixers imported before they had their own recipes are ingredients with a fixed price
    const frozenMixers = book.ingredients.some((i) => i.supplier === 'House-made (prep recipe)');
    if (!imported && !frozenMixers) return;
    let active = true;
    import('../../data/blueMansionDrinks').then(
      ({ BLUE_MANSION_DRINKS, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS }) => {
        if (!active) return;
        let converted = 0;
        setBook((prev) => {
          const r = removeRetired(prev, REMOVED_MENU_DRINK_IDS, REMOVED_MENU_INGREDIENT_IDS);
          const u = upgradeHouseMixers(r.book, sanitizeBook(BLUE_MANSION_DRINKS));
          converted = u.converted;
          return r.removedDrinks || r.removedIngredients || u.converted ? u.book : prev;
        });
        if (converted) {
          onNotice(
            'info',
            `Moved ${converted} house-made mixers into their own section with their recipes and SOPs. Their cost now follows the ingredient prices.`
          );
        }
      }
    );
    return () => {
      active = false;
      cleanedRef.current = false;
    };
    // Runs once, after the saved list is known
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadingMenu]);

  useEffect(() => {
    if (loadingMenu) return;
    if (!saveDrinkBook(book) && !warnedRef.current) {
      warnedRef.current = true;
      onNotice('error', 'Could not save drinks in this browser. Use "Backup" to keep a copy of your work.');
    }
  }, [book, onNotice, loadingMenu]);

  const categories = useMemo(
    () => Array.from(new Set(book.drinks.map((d) => d.category).filter(Boolean))).sort(),
    [book.drinks]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...book.drinks]
      .filter((d) => !category || d.category === category)
      .filter((d) => !q || d.name.toLowerCase().includes(q))
      .sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  }, [book.drinks, query, category]);

  const index = useMemo(() => costIndex(book.ingredients, book.mixers), [book.ingredients, book.mixers]);
  const costings = useMemo(
    () => new Map(book.drinks.map((d) => [d.id, costDrink(d, index)])),
    [book.drinks, index]
  );

  const priced = book.drinks.filter((d) => costings.get(d.id)!.sellingPrice > 0);
  const avgPct = priced.length
    ? priced.reduce((s, d) => s + (costings.get(d.id)!.costPct ?? 0), 0) / priced.length
    : null;
  const overCount = priced.filter((d) => isOverTarget(costings.get(d.id)!, targetFor(d, book))).length;

  const addMenuDrinks = async () => {
    try {
      const { BLUE_MANSION_DRINKS } = await import('../../data/blueMansionDrinks');
      const r = mergeBooks(book, sanitizeBook(BLUE_MANSION_DRINKS));
      if (r.addedDrinks === 0 && r.addedIngredients === 0 && r.addedMixers === 0) {
        onNotice('info', 'All the Blue Mansion menu drinks are already in your list.');
        return;
      }
      const ok = window.confirm(
        `Add ${r.addedDrinks} menu drinks, ${r.addedMixers} mixers and ${r.addedIngredients} ingredients from the drinks costing workbook?\n\nNothing you have already keyed in is changed: drinks, mixers and ingredients with the same name are kept as they are${r.skippedDrinks.length ? ` (${r.skippedDrinks.length} drinks skipped)` : ''}.`
      );
      if (!ok) return;
      setBook(r.book);
      onNotice('info', `Added ${r.addedDrinks} drinks, ${r.addedMixers} mixers and ${r.addedIngredients} ingredients.`);
    } catch {
      onNotice('error', 'Could not load the Blue Mansion menu drinks.');
    }
  };

  const saveDrink = (d: Drink) => {
    setBook((prev) => ({
      ...prev,
      drinks: prev.drinks.some((x) => x.id === d.id)
        ? prev.drinks.map((x) => (x.id === d.id ? d : x))
        : [...prev.drinks, d],
    }));
    setExpanded((prev) => new Set(prev).add(d.id));
    setEditing(null);
  };

  const deleteDrink = (d: Drink) => {
    if (!window.confirm(`Delete "${d.name}" and its SOP?`)) return;
    setBook((prev) => ({ ...prev, drinks: prev.drinks.filter((x) => x.id !== d.id) }));
  };

  const duplicateDrink = (d: Drink) => {
    const names = new Set(book.drinks.map((x) => x.name.toLowerCase()));
    let name = `${d.name} (copy)`;
    for (let n = 2; names.has(name.toLowerCase()); n++) name = `${d.name} (copy ${n})`;
    setEditing({ drink: { ...d, id: newId('drk'), name }, isNew: true });
  };

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const commitTarget = () => {
    const v = Number(targetInput);
    if (v > 0 && v < 100) setBook((prev) => ({ ...prev, targetCostPct: v / 100 }));
    else setTargetInput(String(Math.round(book.targetCostPct * 100)));
  };

  const downloadPdf = async (options: PdfOptions) => {
    try {
      // Loaded on demand: the PDF library is large and only needed here
      const { downloadDrinksPdf } = await import('../../utils/drinkPdf');
      downloadDrinksPdf(book, options);
    } catch (err) {
      onNotice('error', `Could not create the PDF: ${err instanceof Error ? err.message : 'unknown error'}`);
    }
  };

  const backup = () => {
    const blob = new Blob([JSON.stringify(book, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Blue_Mansion_Drinks_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const restore = async (file: File) => {
    try {
      const restored = sanitizeBook(JSON.parse(await file.text()));
      if (restored.ingredients.length === 0 && restored.drinks.length === 0 && restored.mixers.length === 0) {
        onNotice('error', `"${file.name}" has no drinks or ingredients in it.`);
        return;
      }
      const count = (b: DrinkBook) =>
        `${b.drinks.length} drinks, ${b.mixers.length} mixers and ${b.ingredients.length} ingredients`;
      const msg = `Replace your current ${count(book)} with the ${count(restored)} in "${file.name}"?`;
      if (!window.confirm(msg)) return;
      setBook(restored);
      setTargetInput(String(Math.round(restored.targetCostPct * 100)));
      onNotice('info', `Restored ${count(restored)}.`);
    } catch {
      onNotice('error', `"${file.name}" is not a drinks backup file.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Drinks SOP &amp; Costing</h2>
          <p className="text-xs text-slate-500">
            Enter ingredient prices once, build each drink’s recipe and method, and download everything as a PDF.
            Saved in this browser.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={btn}
            onClick={() => void addMenuDrinks()}
            disabled={loadingMenu}
            title="Add any Blue Mansion menu drinks from the costing workbook that are not in your list yet"
          >
            <ListPlus className="h-3.5 w-3.5" /> Add menu drinks
          </button>
          <button type="button" className={btn} onClick={backup} title="Save a copy of all drinks and ingredients to a file">
            <Download className="h-3.5 w-3.5" /> Backup
          </button>
          <button type="button" className={btn} onClick={() => restoreRef.current?.click()} title="Load drinks and ingredients from a backup file">
            <Upload className="h-3.5 w-3.5" /> Restore
          </button>
          <input
            ref={restoreRef}
            type="file"
            accept=".json,application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void restore(f);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            disabled={book.drinks.length === 0 && book.mixers.length === 0}
            onClick={() => setPdfOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FileDown className="h-3.5 w-3.5" /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Drinks</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{book.drinks.length}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Ingredients</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
            {book.ingredients.length}
            <span className="ml-1 text-xs font-medium text-slate-500">
              + {book.mixers.length} mixer{book.mixers.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Average cost %</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{formatPct(avgPct)}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <label className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wide text-slate-500">
            Default target
            <span className="flex items-center gap-1 normal-case">
              <input
                type="number"
                min="1"
                max="99"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                onBlur={commitTarget}
                onKeyDown={(e) => e.key === 'Enter' && commitTarget()}
                className="w-14 rounded border border-slate-300 px-1.5 py-0.5 text-right text-xs text-slate-900"
              />
              %
            </span>
          </label>
          <div className={`mt-1 text-2xl font-bold tabular-nums ${overCount ? 'text-rose-600' : 'text-emerald-700'}`}>
            {overCount}
            <span className="ml-1 text-xs font-medium text-slate-500">over their target</span>
          </div>
        </div>
      </div>

      <IngredientsPanel
        ingredients={book.ingredients}
        drinks={book.drinks}
        mixers={book.mixers}
        onChange={(ingredients) => setBook((prev) => ({ ...prev, ingredients }))}
      />

      <MixersPanel
        mixers={book.mixers}
        ingredients={book.ingredients}
        drinks={book.drinks}
        index={index}
        onChange={(mixers) => setBook((prev) => ({ ...prev, mixers }))}
        onPdf={(id) => void downloadPdf({ drinkIds: [], mixerIds: [id], summary: false, priceList: 'none' })}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Drinks">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Martini className="h-4 w-4 text-slate-600" />
            <h3 className="text-sm font-semibold text-slate-900">Drinks</h3>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <input
              className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
              placeholder="Search drinks…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {categories.length > 0 && (
              <select
                className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Category"
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            )}
            {book.drinks.length > 0 && (
              <button
                type="button"
                className={btn}
                onClick={() =>
                  setExpanded((prev) =>
                    prev.size >= visible.length ? new Set() : new Set(visible.map((d) => d.id))
                  )
                }
              >
                {expanded.size >= visible.length && visible.length > 0 ? 'Collapse all' : 'Expand all'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setEditing({ drink: emptyDrink(), isNew: true })}
              className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" /> Add drink
            </button>
          </div>
        </div>

        {book.drinks.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">
            No drinks yet. Add your ingredients and their prices above, then click <strong>Add drink</strong>.
          </p>
        ) : visible.length === 0 ? (
          <p className="rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-500">No drinks match.</p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <div className="hidden grid-cols-12 gap-2 bg-slate-100 px-3 py-2 text-[11px] font-semibold text-slate-600 sm:grid">
              <span className="col-span-4">Drink</span>
              <span className="col-span-2">Category</span>
              <span className="col-span-1 text-right">Cost</span>
              <span className="col-span-2 text-right">Price</span>
              <span className="col-span-1 text-right">Cost %</span>
              <span className="col-span-2 text-right">Gross profit</span>
            </div>
            <ul className="divide-y divide-slate-100">
              {visible.map((d) => {
                const c = costings.get(d.id)!;
                const open = expanded.has(d.id);
                const target = targetFor(d, book);
                const over = isOverTarget(c, target);
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => toggle(d.id)}
                      aria-expanded={open}
                      className="grid w-full grid-cols-12 items-center gap-2 px-3 py-2.5 text-left text-sm hover:bg-slate-50 cursor-pointer"
                    >
                      <span className="col-span-12 flex items-center gap-1.5 font-medium text-slate-900 sm:col-span-4">
                        {open ? <ChevronDown className="h-4 w-4 shrink-0" /> : <ChevronRight className="h-4 w-4 shrink-0" />}
                        {d.name}
                        {c.missingCount > 0 && (
                          <span className="rounded-full bg-amber-100 px-1.5 text-[10px] font-semibold text-amber-800">
                            missing ingredient
                          </span>
                        )}
                      </span>
                      <span className="col-span-3 truncate text-xs text-slate-500 sm:col-span-2">{d.category || '—'}</span>
                      <span className="col-span-3 whitespace-nowrap text-right tabular-nums sm:col-span-1">{formatRM(c.totalCost)}</span>
                      <span className="col-span-3 whitespace-nowrap text-right tabular-nums text-slate-600 sm:col-span-2">
                        {c.sellingPrice > 0 ? formatRM(c.sellingPrice) : '—'}
                      </span>
                      <span
                        className={`col-span-3 whitespace-nowrap text-right font-semibold tabular-nums sm:col-span-1 ${
                          c.costPct == null ? 'text-slate-400' : over ? 'text-rose-600' : 'text-emerald-700'
                        }`}
                      >
                        {formatPct(c.costPct)}
                      </span>
                      <span className="col-span-2 hidden whitespace-nowrap text-right tabular-nums sm:block">
                        {c.sellingPrice > 0 ? formatRM(c.grossProfit) : '—'}
                      </span>
                    </button>

                    {open && (
                      <div className="space-y-4 bg-slate-50/60 px-4 pb-4 pt-1 sm:px-9">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="text-xs text-slate-600">
                            {[
                              d.glassware && `Glass: ${d.glassware}`,
                              d.garnish && `Garnish: ${d.garnish}`,
                              `Target cost: ${formatPct(target)}${d.targetCostPct ? '' : ' (default)'}`,
                            ]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            <button type="button" className={btn} onClick={() => setEditing({ drink: d, isNew: false })}>
                              <Pencil className="h-3.5 w-3.5" /> Edit
                            </button>
                            <button type="button" className={btn} onClick={() => duplicateDrink(d)}>
                              <Copy className="h-3.5 w-3.5" /> Duplicate
                            </button>
                            <button type="button" className={btn} onClick={() => void downloadPdf({ drinkIds: [d.id], summary: false, priceList: 'none' })}>
                              <FileDown className="h-3.5 w-3.5" /> PDF
                            </button>
                            <button
                              type="button"
                              className={`${btn} border-rose-200 text-rose-700 hover:bg-rose-50`}
                              onClick={() => deleteDrink(d)}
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
                                  <th className="px-3 py-1.5 text-left font-semibold">Ingredient</th>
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
                                    Total cost per drink
                                  </td>
                                  <td className="px-3 py-1.5 text-right tabular-nums">{formatRM(c.totalCost)}</td>
                                </tr>
                              </tfoot>
                            </table>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <h4 className="mb-1 text-xs font-semibold text-slate-900">Method (SOP)</h4>
                              {d.steps.length ? (
                                <ol className="list-decimal space-y-1 pl-5 text-xs text-slate-700">
                                  {d.steps.map((s, i) => (
                                    <li key={i}>{s}</li>
                                  ))}
                                </ol>
                              ) : (
                                <p className="text-xs text-slate-400">No steps yet</p>
                              )}
                            </div>
                            {d.notes && (
                              <div>
                                <h4 className="mb-1 text-xs font-semibold text-slate-900">Notes</h4>
                                <p className="whitespace-pre-line text-xs text-slate-700">{d.notes}</p>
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
        )}
      </section>

      {pdfOpen && (
        <DownloadPdfDialog
          drinks={book.drinks}
          mixers={book.mixers}
          ingredients={book.ingredients}
          initialSelection={
            category || query.trim() ? visible.map((d) => d.id) : book.drinks.map((d) => d.id)
          }
          onDownload={(options) => {
            setPdfOpen(false);
            void downloadPdf(options);
          }}
          onClose={() => setPdfOpen(false)}
        />
      )}

      {editing && (
        <DrinkEditor
          drink={editing.drink}
          isNew={editing.isNew}
          ingredients={book.ingredients}
          mixers={book.mixers}
          categories={categories}
          existingNames={book.drinks.filter((d) => d.id !== editing.drink.id).map((d) => d.name)}
          targetCostPct={book.targetCostPct}
          onSave={saveDrink}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
};
