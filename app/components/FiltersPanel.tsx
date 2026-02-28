"use client";

import {
  defaultFilters,
  priceRanges,
  ratingOptions,
  tagOptions,
  type ProductFilters,
} from "../data/filters";

type FiltersPanelProps = {
  value: ProductFilters;
  onChange: (filters: ProductFilters) => void;
};

export default function FiltersPanel({ value, onChange }: FiltersPanelProps) {
  const update = (partial: Partial<ProductFilters>) => {
    onChange({ ...value, ...partial });
  };

  const toggleInArray = (list: string[], item: string) =>
    list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Quick filters
        </p>
        <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={value.primeOnly}
              onChange={(event) => update({ primeOnly: event.target.checked })}
              className="h-4 w-4"
            />
            Prime delivery
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={value.inStockOnly}
              onChange={(event) => update({ inStockOnly: event.target.checked })}
              className="h-4 w-4"
            />
            In stock only
          </label>
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Price
        </p>
        <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          {priceRanges.map((range) => (
            <label key={range.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={value.priceRanges.includes(range.id)}
                onChange={() =>
                  update({
                    priceRanges: toggleInArray(value.priceRanges, range.id),
                  })
                }
              />
              {range.label}
            </label>
          ))}
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Rating
        </p>
        <div className="mt-4 space-y-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
          {ratingOptions.map((option) => (
            <label key={option.value} className="flex items-center gap-2">
              <input
                type="radio"
                name="rating"
                className="h-4 w-4"
                checked={value.minRating === option.value}
                onChange={() => update({ minRating: option.value })}
              />
              {option.label}
            </label>
          ))}
          <button
            type="button"
            onClick={() => update({ minRating: null })}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
          >
            Clear rating
          </button>
        </div>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Tags
        </p>
        <div className="mt-4 grid gap-2 rounded-2xl bg-slate-50 p-4 text-xs text-slate-700">
          {tagOptions.map((tag) => (
            <label key={tag} className="flex items-center gap-2">
              <input
                type="checkbox"
                className="h-4 w-4"
                checked={value.tags.includes(tag)}
                onChange={() => update({ tags: toggleInArray(value.tags, tag) })}
              />
              {tag}
            </label>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange({ ...defaultFilters })}
        className="w-full rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
      >
        Reset filters
      </button>
    </div>
  );
}
