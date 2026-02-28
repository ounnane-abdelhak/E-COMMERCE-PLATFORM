"use client";

import Image from "next/image";
import Link from "next/link";
import RatingPill from "./RatingPill";
import type { Product } from "../data/catalog";
import { useCart } from "./CartProvider";
import { useCommerce } from "./CommerceProvider";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const { wishlist, compare, toggleWishlist, toggleCompare } = useCommerce();
  const isWishlisted = wishlist.includes(product.slug);
  const isCompared = compare.includes(product.slug);

  return (
    <article className="group relative flex h-[430px] w-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white p-4 shadow-[0_20px_30px_-26px_rgba(15,23,42,0.7)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_40px_-24px_rgba(15,23,42,0.45)] sm:h-[500px]">
      <Link
        href={`/product/${product.slug}`}
        aria-label={`View details for ${product.name}`}
        className="absolute inset-0 z-10 rounded-[24px]"
      />

      <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
            {product.tag}
          </span>
          {product.prime && (
            <span className="rounded-full bg-blue-600 px-2.5 py-1 text-white">
              Prime
            </span>
          )}
        </div>
        <span
          className={`rounded-full px-2.5 py-1 ${
            product.stock > 0
              ? "bg-emerald-100 text-emerald-700"
              : "bg-rose-100 text-rose-700"
          }`}
        >
          {product.stock > 0 ? "In stock" : "Out of stock"}
        </span>
      </div>

      <div className="relative mb-4 h-48 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-900/20 to-transparent" />
      </div>

      <div className="relative z-20 flex items-start justify-between gap-2">
        <h3 className="min-h-[3.5rem] pr-1 text-[1.06rem] font-semibold leading-6 text-slate-900">
          {product.name}
        </h3>
      </div>

      <p className="relative z-20 mt-1 text-xs font-medium text-slate-500">
        {product.category}
      </p>

      <div className="relative z-20 mt-2 flex items-center justify-between gap-3">
        <p className="text-[2rem] font-semibold leading-none text-slate-900">
          {product.price}
        </p>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
          Details
        </span>
      </div>

      <div className="relative z-20 mt-3">
        <RatingPill rating={product.rating} reviews={product.reviews} />
      </div>

      <div className="relative z-20 mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          className={`rounded-full border px-3 py-1.5 transition ${
            isWishlisted
              ? "border-rose-200 bg-rose-100 text-rose-700"
              : "border-slate-200 bg-white text-slate-600 hover:border-rose-200 hover:text-rose-600"
          }`}
        >
          {isWishlisted ? "Saved" : "Save"}
        </button>
        <button
          type="button"
          onClick={() => toggleCompare(product.slug)}
          className={`rounded-full border px-3 py-1.5 transition ${
            isCompared
              ? "border-indigo-200 bg-indigo-100 text-indigo-700"
              : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600"
          }`}
        >
          {isCompared ? "Compare +" : "Compare"}
        </button>
      </div>

      <button
        className="relative z-20 mt-4 rounded-full bg-[#0f172a] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#111827] disabled:cursor-not-allowed disabled:opacity-50"
        onClick={() => {
          addItem(product);
          openCart();
        }}
        disabled={product.stock === 0}
      >
        Add to cart
      </button>
    </article>
  );
}
