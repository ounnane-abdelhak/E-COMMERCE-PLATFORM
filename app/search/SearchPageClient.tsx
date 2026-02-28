"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import FiltersPanel from "../components/FiltersPanel";
import ProductCard from "../components/ProductCard";
import { categories, products } from "../data/catalog";
import { applyFilters, defaultFilters } from "../data/filters";

const sortOptions = [
  { label: "Relevance", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

export default function SearchPageClient() {
  const searchParams = useSearchParams();
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState("featured");
  const query = searchParams.get("q")?.trim() ?? "";
  const department = searchParams.get("dept")?.trim() ?? "all";
  const departmentLabel =
    categories.find((category) => category.slug === department)?.label ??
    "All Departments";

  const baseItems = useMemo(() => {
    const categoryItems =
      department === "all"
        ? products
        : products.filter((item) => item.category === departmentLabel);

    if (!query) return categoryItems;
    return categoryItems.filter((item) =>
      [item.name, item.category, item.description, item.tag]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  }, [department, departmentLabel, query]);

  const filtered = useMemo(
    () => applyFilters(baseItems, filters),
    [baseItems, filters]
  );

  const sorted = useMemo(() => {
    const items = [...filtered];
    switch (sortBy) {
      case "price-asc":
        return items.sort((a, b) => a.priceValue - b.priceValue);
      case "price-desc":
        return items.sort((a, b) => b.priceValue - a.priceValue);
      case "rating":
        return items.sort((a, b) => Number(b.rating) - Number(a.rating));
      default:
        return items;
    }
  }, [filtered, sortBy]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Search
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Results for &quot;{query || "All products"}&quot;
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Department: <span className="font-semibold">{departmentLabel}</span>
        </p>
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.3fr_0.7fr]">
        <aside>
          <FiltersPanel value={filters} onChange={setFilters} />
        </aside>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">{sorted.length} items found</p>
            <div className="flex items-center gap-3">
              <label className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Sort
              </label>
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
