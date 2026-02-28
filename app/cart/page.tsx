"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../components/CartProvider";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  const tax = subtotal * 0.06;
  const total = subtotal + tax;

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Cart
          </p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Your shopping cart
          </h1>
        </div>
        <Link
          href="/checkout"
          className="rounded-full bg-[#febd69] px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900"
        >
          Proceed to checkout
        </Link>
      </div>

      <section className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
        <div className="space-y-4">
          {items.length === 0 && (
            <div className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm text-slate-600">
                Your cart is empty. Start exploring departments to add items.
              </p>
            </div>
          )}
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex flex-wrap items-center gap-6 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={96}
                height={96}
                className="h-24 w-24 rounded-2xl object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  {item.name}
                </p>
                <p className="mt-2 text-sm text-slate-600">{item.price}</p>
                <button
                  onClick={() => removeItem(item.slug)}
                  className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
                >
                  Remove
                </button>
              </div>
              <div className="text-right">
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  Qty
                  <select
                    value={item.quantity}
                    onChange={(event) =>
                      updateQuantity(item.slug, Number(event.target.value))
                    }
                    className="rounded-full border border-slate-200 px-2 py-1"
                  >
                    {[1, 2, 3, 4, 5].map((qty) => (
                      <option key={qty} value={qty}>
                        {qty}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
            Order summary
          </p>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Taxes</span>
              <span>${tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4 text-base font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          {items.length === 0 ? (
            <button
              className="mt-6 w-full rounded-full bg-[#131921] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white disabled:cursor-not-allowed disabled:opacity-50"
              disabled
            >
              Checkout
            </button>
          ) : (
            <Link
              href="/checkout"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#131921] px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#0f172a]"
            >
              Checkout
            </Link>
          )}
          <p className="mt-3 text-xs text-slate-500">
            By placing your order you agree to our terms.
          </p>
        </div>
      </section>
    </main>
  );
}
