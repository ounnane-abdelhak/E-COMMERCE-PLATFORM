"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { categories, products } from "../data/catalog";
import { useCommerce } from "./CommerceProvider";

const trendingSearches = [
  "wireless earbuds",
  "standing desk",
  "air purifier",
  "gift cards",
  "home lighting",
];

type SearchBoxProps = {
  onSubmit?: () => void;
};

const departments = [
  { label: "All Departments", value: "all" },
  ...categories.map((category) => ({
    label: category.label,
    value: category.slug,
  })),
];

export default function SearchBox({ onSubmit }: SearchBoxProps) {
  const router = useRouter();
  const { recentSearches, addSearch, clearSearches } = useCommerce();
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const suggestionRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const searchInputId = useId();
  const suggestionListId = useId();

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (activeIndex < 0) return;
    suggestionRefs.current[activeIndex]?.scrollIntoView({
      block: "nearest",
    });
  }, [activeIndex]);

  const scopedProducts = useMemo(() => {
    if (department === "all") {
      return products;
    }
    const categoryLabel =
      categories.find((category) => category.slug === department)?.label ?? "";
    return products.filter((item) => item.category === categoryLabel);
  }, [department]);

  const suggestions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return scopedProducts.slice(0, 6);

    return scopedProducts
      .filter((item) =>
        [item.name, item.category, item.description, item.tag]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      )
      .slice(0, 8);
  }, [query, scopedProducts]);

  const selectedDepartmentLabel =
    departments.find((item) => item.value === department)?.label ??
    "All Departments";

  const activeSuggestion =
    activeIndex >= 0 ? suggestions[activeIndex] : undefined;
  const normalizedQuery = query.trim();
  const hasQuery = normalizedQuery.length > 0;
  const resultsHref = `/search?q=${encodeURIComponent(normalizedQuery)}&dept=${encodeURIComponent(department)}`;

  const rememberSearch = (term: string) => {
    addSearch(term);
    setOpen(false);
    onSubmit?.();
  };

  const openProductFromSuggestion = (slug: string, productName: string) => {
    rememberSearch(productName);
    setOpen(false);
    router.push(`/product/${slug}`);
  };

  return (
    <div ref={containerRef} className="relative flex h-full w-full items-center">
      <input name="dept" value={department} readOnly hidden />
      <div className="flex h-full w-full items-center rounded-xl border border-slate-200 bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:rounded-2xl">
        <label htmlFor={searchInputId} className="sr-only">
          Search products
        </label>
        <div className="relative hidden h-full items-center md:flex">
          <select
            value={department}
            onChange={(event) => {
              setDepartment(event.target.value);
              setActiveIndex(-1);
            }}
            onFocus={() => setOpen(true)}
            aria-label="Department"
            className="h-full rounded-l-2xl bg-gradient-to-b from-slate-100 to-slate-200 px-4 pr-9 text-xs font-semibold uppercase tracking-[0.16em] text-slate-700 outline-none transition hover:from-slate-50 hover:to-slate-200"
          >
            {departments.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 text-[10px] text-slate-500">
            ▼
          </span>
        </div>

        <div className="hidden h-7 w-px bg-slate-200 md:block" />

        <div className="relative flex min-w-0 flex-1 items-center">
          <span className="pointer-events-none pl-3 text-slate-400">
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </span>
          <input
            id={searchInputId}
            role="combobox"
            aria-expanded={open}
            aria-controls={suggestionListId}
            aria-activedescendant={
              activeSuggestion ? `${suggestionListId}-${activeIndex}` : undefined
            }
            name="q"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                if (!open) setOpen(true);
                setActiveIndex((prev) => {
                  if (suggestions.length === 0) return -1;
                  if (prev >= suggestions.length - 1) return 0;
                  return prev + 1;
                });
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((prev) => {
                  if (suggestions.length === 0) return -1;
                  if (prev <= 0) return suggestions.length - 1;
                  return prev - 1;
                });
              }
              if (event.key === "Escape") {
                setOpen(false);
              }
              if (event.key === "Enter") {
                if (open && activeSuggestion) {
                  event.preventDefault();
                  openProductFromSuggestion(
                    activeSuggestion.slug,
                    activeSuggestion.name
                  );
                  return;
                }
                rememberSearch(query);
              }
            }}
            className="h-full min-w-0 flex-1 px-2.5 text-sm font-medium text-slate-700 placeholder:text-slate-400 focus:outline-none sm:px-3"
            placeholder="Search products, brands..."
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mr-1 rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              aria-label="Clear search"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m18 6-12 12" />
                <path d="m6 6 12 12" />
              </svg>
            </button>
          )}
        </div>

        <button
          type="submit"
          onClick={() => rememberSearch(query)}
          className="mx-1 my-1 inline-flex h-[calc(100%-0.5rem)] items-center justify-center rounded-lg bg-gradient-to-r from-amber-400 via-orange-300 to-amber-400 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-900 shadow-[0_10px_20px_-14px_rgba(249,115,22,0.9)] transition hover:from-amber-300 hover:via-orange-200 hover:to-amber-300 sm:rounded-xl sm:px-5 sm:text-xs sm:tracking-[0.2em]"
        >
          Search
        </button>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+0.6rem)] z-50 overflow-hidden rounded-xl border border-slate-200 bg-white/95 shadow-[0_35px_45px_-28px_rgba(15,23,42,0.55)] backdrop-blur sm:rounded-2xl">
          <div className="grid md:grid-cols-[1.25fr_0.75fr]">
            <div className="border-b border-slate-200 p-4 md:border-b-0 md:border-r">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Suggestions
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  {selectedDepartmentLabel}
                </p>
              </div>
              {hasQuery && (
                <Link
                  href={resultsHref}
                  onClick={() => rememberSearch(query)}
                  className="mt-2 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-700"
                >
                  See all results for &quot;{normalizedQuery}&quot;
                </Link>
              )}
              <div
                id={suggestionListId}
                role="listbox"
                className="mt-3 max-h-[48vh] space-y-2 overflow-y-auto pr-1 sm:max-h-[320px]"
              >
                {suggestions.length === 0 && (
                  <p className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 py-4 text-sm text-slate-500">
                    No results. Try another keyword or department.
                  </p>
                )}
                {suggestions.map((item, index) => (
                  <Link
                    id={`${suggestionListId}-${index}`}
                    key={item.slug}
                    href={`/product/${item.slug}`}
                    ref={(node) => {
                      suggestionRefs.current[index] = node;
                    }}
                    role="option"
                    aria-selected={activeSuggestion?.slug === item.slug}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      rememberSearch(item.name);
                      setOpen(false);
                    }}
                    className={`grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-xl border px-2 py-2 text-sm transition ${
                      activeSuggestion?.slug === item.slug
                        ? "border-amber-200 bg-amber-50 text-slate-900"
                        : "border-slate-100 text-slate-700 hover:border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="relative h-11 w-11 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium">{item.name}</p>
                      <p className="text-[11px] uppercase tracking-[0.15em] text-slate-500">
                        {item.category}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      {item.price}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Recent searches
                </p>
                {recentSearches.length > 0 && (
                  <button
                    type="button"
                    onClick={clearSearches}
                    className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
                  >
                    Clear
                  </button>
                )}
              </div>
              <div className="mt-3 space-y-2">
                {recentSearches.length === 0 && (
                  <p className="text-xs text-slate-400">No recent searches.</p>
                )}
                {recentSearches.map((item) => (
                  <Link
                    key={item}
                    href={`/search?q=${encodeURIComponent(item)}&dept=all`}
                    onClick={() => rememberSearch(item)}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-3 py-2 text-xs text-slate-600 transition hover:border-slate-200 hover:bg-slate-50"
                  >
                    {item}
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Departments
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {departments.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setDepartment(item.value);
                      setOpen(true);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] transition ${
                      department === item.value
                        ? "border-amber-300 bg-amber-50 text-amber-700"
                        : "border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                Trending
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <Link
                    key={term}
                    href={`/search?q=${encodeURIComponent(term)}&dept=all`}
                    onClick={() => {
                      rememberSearch(term);
                      setOpen(false);
                    }}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Tip: use Up/Down and Enter to pick a suggestion fast
          </div>
        </div>
      )}
    </div>
  );
}
