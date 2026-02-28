"use client";

import Link from "next/link";
import { use, useEffect, useMemo, useState } from "react";
import RatingPill from "../../components/RatingPill";
import ProductGallery from "../../components/ProductGallery";
import { products } from "../../data/catalog";
import { useCart } from "../../components/CartProvider";
import { useCommerce } from "../../components/CommerceProvider";

const highlights = [
  "Free 2-day delivery",
  "30-day returns",
  "Extended warranty",
  "Ships in recycled packaging",
];

const colorOptions = ["Midnight", "Stone", "Sand", "Forest"];
const sizeOptions = ["Small", "Medium", "Large"];

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const product =
    products.find((item) => item.slug === resolvedParams.slug) ?? products[0];
  const { addItem, openCart } = useCart();
  const { addRecentView, toggleWishlist, wishlist, toggleCompare, compare } =
    useCommerce();
  const [color, setColor] = useState(colorOptions[0]);
  const [size, setSize] = useState(sizeOptions[1]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    addRecentView(product.slug);
  }, [addRecentView, product.slug]);

  const eta = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }, []);

  const isWishlisted = wishlist.includes(product.slug);
  const isCompared = compare.includes(product.slug);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 py-8">
      <div className="text-xs uppercase tracking-[0.25em] text-slate-500">
        <Link href="/">Home</Link> / <span>{product.category}</span>
      </div>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-4">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <ProductGallery images={product.gallery} name={product.name} />
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Highlights
            </p>
            <ul className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            {product.tag}
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900">
            {product.name}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            {product.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <RatingPill rating={product.rating} reviews={product.reviews} />
            <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
              {product.category}
            </span>
            {product.prime && (
              <span className="rounded-full bg-blue-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-700">
                Prime
              </span>
            )}
          </div>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-3xl font-semibold text-slate-900">
              {product.price}
            </span>
            <span className="text-xs text-slate-500">
              Arrives by {eta}
            </span>
          </div>
          <div className="mt-3 text-xs uppercase tracking-[0.2em] text-slate-500">
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </div>

          <div className="mt-5 grid gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Color
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {colorOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setColor(option)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                      color === option
                        ? "border-amber-300 bg-amber-50 text-amber-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Size
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizeOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSize(option)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                      size === option
                        ? "border-amber-300 bg-amber-50 text-amber-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Quantity
              </p>
              <select
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="mt-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
              >
                {[1, 2, 3, 4, 5].map((qty) => (
                  <option key={qty} value={qty}>
                    {qty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid gap-3">
            <button
              className="rounded-full bg-[#febd69] px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={() => {
                addItem(product, quantity);
                openCart();
              }}
              disabled={product.stock === 0}
            >
              Add to cart
            </button>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleWishlist(product.slug)}
                className={`flex-1 rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isWishlisted
                    ? "border-rose-200 bg-rose-100 text-rose-700"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                {isWishlisted ? "Saved" : "Save"}
              </button>
              <button
                onClick={() => toggleCompare(product.slug)}
                className={`flex-1 rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] ${
                  isCompared
                    ? "border-indigo-200 bg-indigo-100 text-indigo-700"
                    : "border-slate-200 text-slate-700"
                }`}
              >
                {isCompared ? "Compare +" : "Compare"}
              </button>
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Delivery
            </p>
            <p className="mt-2 text-sm text-slate-700">
              Arrives by {eta}. Free returns within 30 days.
            </p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.6fr_0.4fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Product details
          </p>
          <div className="mt-4 grid gap-4 text-sm text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span>Materials</span>
              <span>Premium composite</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span>Warranty</span>
              <span>2-year coverage</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span>Ships from</span>
              <span>Fulfillment Hub 3</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Returns</span>
              <span>30-day returns</span>
            </div>
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Customer reviews
          </p>
          <div className="mt-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-700">
                &quot;Build quality is impressive and the delivery was fast.&quot;
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                Verified purchase
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm text-slate-700">
                &quot;Worth every dollar, feels premium and looks great.&quot;
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                Verified purchase
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-4 z-40 mx-auto w-full max-w-4xl px-4">
        <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white/95 px-4 sm:px-6 py-3 shadow-xl backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              {product.name}
            </p>
            <p className="text-sm font-semibold text-slate-900">{product.price}</p>
          </div>
          <button
            className="rounded-full bg-[#131921] px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => {
              addItem(product, quantity);
              openCart();
            }}
            disabled={product.stock === 0}
          >
            Add to cart
          </button>
        </div>
      </div>
    </main>
  );
}
