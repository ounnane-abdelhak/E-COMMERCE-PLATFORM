"use client";

import Link from "next/link";
import { useCart } from "../components/CartProvider";

export default function OrderConfirmationPage() {
  const { itemCount, subtotal } = useCart();

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 sm:px-6 py-16">
      <div className="rounded-[32px] border border-emerald-200 bg-white p-8 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-600">
          Order confirmed
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-900">
          Thanks for your purchase!
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Your order has been placed and will be processed shortly. Confirmation
          has been sent to your email.
        </p>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          Items: {itemCount} • Subtotal: ${subtotal.toFixed(2)}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/orders"
            className="rounded-full bg-[#131921] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
          >
            Track order
          </Link>
          <Link
            href="/"
            className="rounded-full border border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
