import type { Product } from "./catalog";

export type ProductFilters = {
  priceRanges: string[];
  minRating: number | null;
  tags: string[];
  primeOnly: boolean;
  inStockOnly: boolean;
};

export const defaultFilters: ProductFilters = {
  priceRanges: [],
  minRating: null,
  tags: [],
  primeOnly: false,
  inStockOnly: false,
};

export const priceRanges = [
  { id: "under-50", label: "Under $50", min: 0, max: 49.99 },
  { id: "50-100", label: "$50 to $100", min: 50, max: 100 },
  { id: "100-200", label: "$100 to $200", min: 100, max: 200 },
  { id: "200-plus", label: "$200 & up", min: 200, max: Infinity },
];

export const ratingOptions = [
  { label: "4.0 & up", value: 4.0 },
  { label: "4.5 & up", value: 4.5 },
  { label: "4.8 & up", value: 4.8 },
];

export const tagOptions = [
  "Best Seller",
  "Top Rated",
  "Editors' Pick",
  "Trending",
  "Cozy pick",
  "Everyday",
  "Design pick",
  "Luxury",
  "Staff pick",
  "Healthy home",
  "Outdoor",
  "Vegan",
];

export function applyFilters(items: Product[], filters: ProductFilters) {
  return items.filter((product) => {
    const inStockMatch = !filters.inStockOnly || product.stock > 0;
    const primeMatch = !filters.primeOnly || product.prime;

    const ratingValue = Number(product.rating);
    const ratingMatch =
      filters.minRating === null || ratingValue >= filters.minRating;

    const priceMatch =
      filters.priceRanges.length === 0 ||
      filters.priceRanges.some((rangeId) => {
        const range = priceRanges.find((item) => item.id === rangeId);
        if (!range) return true;
        return product.priceValue >= range.min && product.priceValue <= range.max;
      });

    const tagMatch =
      filters.tags.length === 0 || filters.tags.includes(product.tag);

    return inStockMatch && primeMatch && ratingMatch && priceMatch && tagMatch;
  });
}
