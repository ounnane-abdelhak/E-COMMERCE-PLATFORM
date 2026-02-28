"use client";

import { useCommerce } from "../components/CommerceProvider";
import { products } from "../data/catalog";

export default function ComparePage() {
  const { compare, toggleCompare } = useCommerce();
  const items = products.filter((item) => compare.includes(item.slug));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Compare
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Compare products
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-sm text-slate-600">
            Add products to compare and review key specs side by side.
          </p>
        </div>
      ) : (
        <div className="overflow-auto rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <table className="min-w-[640px] w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-slate-500">
                <th className="py-3">Feature</th>
                {items.map((item) => (
                  <th key={item.slug} className="py-3">
                    <div className="flex items-center justify-between gap-2">
                      <span>{item.name}</span>
                      <button
                        onClick={() => toggleCompare(item.slug)}
                        className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-100">
                <td className="py-4 text-slate-500">Price</td>
                {items.map((item) => (
                  <td key={item.slug} className="py-4 font-semibold text-slate-900">
                    {item.price}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-slate-100">
                <td className="py-4 text-slate-500">Rating</td>
                {items.map((item) => (
                  <td key={item.slug} className="py-4 text-slate-700">
                    {item.rating} ★
                  </td>
                ))}
              </tr>
              <tr className="border-t border-slate-100">
                <td className="py-4 text-slate-500">Prime</td>
                {items.map((item) => (
                  <td key={item.slug} className="py-4 text-slate-700">
                    {item.prime ? "Yes" : "No"}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-slate-100">
                <td className="py-4 text-slate-500">Stock</td>
                {items.map((item) => (
                  <td key={item.slug} className="py-4 text-slate-700">
                    {item.stock > 0 ? `${item.stock} available` : "Out of stock"}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-slate-100">
                <td className="py-4 text-slate-500">Category</td>
                {items.map((item) => (
                  <td key={item.slug} className="py-4 text-slate-700">
                    {item.category}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
