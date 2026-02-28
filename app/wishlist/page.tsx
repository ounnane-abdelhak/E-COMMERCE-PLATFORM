"use client";

import ProductCard from "../components/ProductCard";
import { products } from "../data/catalog";
import { useCommerce } from "../components/CommerceProvider";

export default function WishlistPage() {
  const { wishlist } = useCommerce();
  const items = products.filter((item) => wishlist.includes(item.slug));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Wishlist
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Saved items
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">
            Your wishlist is empty. Save items to revisit later.
          </p>
        </div>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </section>
      )}
    </main>
  );
}
