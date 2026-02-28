"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import FiltersPanel from "../../components/FiltersPanel";
import ProductCard from "../../components/ProductCard";
import { categories, products } from "../../data/catalog";
import { applyFilters, defaultFilters } from "../../data/filters";

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

export default function CategoryPageClient({ slug }: { slug: string }) {
  const category = categories.find((item) => item.slug === slug);
  const label = category?.label ?? "All products";
  const heroImage =
    category?.image ??
    categories[0]?.image ??
    "/images/illustrations/categories/electronics.svg";
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState("featured");

  const baseItems = category
    ? products.filter((item) => item.category === category.label)
    : products;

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
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 sm:px-6 py-8">
      <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white">
        <div className="absolute inset-0">
          <Image src={heroImage} alt={label} fill className="h-full w-full object-cover" />
        </div>
        <div className="relative bg-gradient-to-r from-white/95 via-white/85 to-white/30 px-8 py-12">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Category
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            {label}
          </h1>
          <p className="mt-3 max-w-lg text-sm text-slate-600">
            Explore curated best sellers, essentials, and new arrivals in this
            department.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          {sorted.length} products found
        </p>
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

      <section className="grid gap-6 lg:grid-cols-[0.3fr_0.7fr]">
        <aside className="space-y-6">
          <FiltersPanel value={filters} onChange={setFilters} />
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Browse
            </p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-slate-700">
              {categories.map((item) => (
                <Link key={item.slug} href={`/category/${item.slug}`}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
