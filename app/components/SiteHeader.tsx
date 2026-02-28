"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { categories } from "../data/catalog";
import { useCart } from "./CartProvider";
import { useCommerce } from "./CommerceProvider";
import { useUserProfile } from "./UserProfileProvider";
import SearchBox from "./SearchBox";

const topLinks = [
  { label: "Today's Deals", href: "/deals" },
  { label: "Customer Service", href: "/help" },
  { label: "Registry", href: "/registry" },
  { label: "Gift Cards", href: "/gift-cards" },
  { label: "Sell", href: "/sell" },
  { label: "New Releases", href: "/new" },
];

const menuHighlights = [
  {
    title: "Mega savings on tech",
    description: "Top gadgets with delivery this week.",
    image: "/images/illustrations/details/detail-1.svg",
  },
  {
    title: "Home refresh",
    description: "Soft textures and smart lighting.",
    image: "/images/illustrations/details/detail-3.svg",
  },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    items,
    itemCount,
    subtotal,
    updateQuantity,
    removeItem,
    isOpen,
    openCart,
    closeCart,
  } = useCart();
  const { wishlist, compare } = useCommerce();
  const { profile } = useUserProfile();
  const firstName = profile.name.trim().split(" ")[0] || "Guest";

  return (
    <header className="relative bg-[#131921] text-white shadow-[0_12px_40px_-30px_rgba(15,23,42,0.9)]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 sm:px-6 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-lg font-bold">
            A
          </div>
          <div>
            <p className="text-sm font-semibold tracking-[0.15em]">E-COMMERCE</p>
            <p className="hidden text-xs text-white/70 sm:block">Premium Marketplace</p>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Link
            href="/wishlist"
            className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Wish {wishlist.length}
          </Link>
          <button
            onClick={openCart}
            className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em]"
          >
            Cart {itemCount}
          </button>
        </div>

        <div className="order-3 flex w-full flex-1 items-center gap-2 lg:order-none">
          <form
            action="/search"
            className="relative flex h-11 w-full min-w-0 items-stretch md:h-12"
          >
            <SearchBox />
          </form>
        </div>

        <div className="hidden items-center gap-3 text-[11px] uppercase tracking-[0.18em] lg:flex">
          <Link href="/account" className="leading-tight">
            <p className="text-white/70 normal-case tracking-normal">
              Hello, {firstName}
            </p>
            <p className="text-xs font-semibold normal-case tracking-normal">
              Account & Lists
            </p>
          </Link>
          <Link href="/orders" className="leading-tight">
            <p className="text-white/70 normal-case tracking-normal">Returns</p>
            <p className="text-xs font-semibold normal-case tracking-normal">
              & Orders
            </p>
          </Link>
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-2 py-1">
            <Link href="/wishlist" className="px-2 py-1 font-semibold tabular-nums">
              Wish {wishlist.length}
            </Link>
            <Link href="/compare" className="px-2 py-1 font-semibold tabular-nums">
              Comp {compare.length}
            </Link>
            <button onClick={openCart} className="px-2 py-1 font-semibold tabular-nums">
              Cart {itemCount}
            </button>
          </div>
          <div className="hidden items-center gap-2 xl:flex">
            <Link
              href="/login"
              className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-semibold"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-[#febd69] px-3 py-1 text-[10px] font-semibold text-slate-900"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#232f3e]">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-3 overflow-x-auto px-4 sm:px-6 py-2.5 text-[11px] uppercase tracking-[0.12em] text-white/80">
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="shrink-0 rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold"
          >
            Browse
          </button>
          {topLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="shrink-0 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <div className="ml-auto hidden items-center gap-4 text-[11px] text-white/70 lg:flex">
            {categories.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`}>
                {category.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full z-30 border-b border-white/10 bg-[#0f172a]">
          <div className="mx-auto grid max-h-[75vh] w-full max-w-6xl gap-6 overflow-y-auto px-4 sm:px-6 py-6 lg:grid-cols-[0.6fr_0.4fr] lg:gap-8 lg:py-8">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                Departments
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/category/${category.slug}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                  >
                    <Image
                      src={category.image}
                      alt={category.label}
                      width={56}
                      height={56}
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {category.label}
                      </p>
                      <p className="text-xs text-white/60">Shop now</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="grid gap-4">
              {menuHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="h-32 overflow-hidden rounded-xl">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={320}
                      height={128}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    {item.title}
                  </p>
                  <p className="text-xs text-white/60">{item.description}</p>
                </div>
              ))}
              <button
                onClick={() => setMenuOpen(false)}
                className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              >
                Close menu
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className={`fixed inset-0 z-40 bg-black/40 transition ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-[360px] max-w-[92vw] bg-white p-4 sm:p-6 text-slate-900 shadow-xl transition ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your cart</h2>
          <button
            onClick={closeCart}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            Close
          </button>
        </div>
        <div className="mt-6 space-y-4">
          {items.length === 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Your cart is empty. Start adding favorites.
            </div>
          )}
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
            >
              <Image
                src={item.image}
                alt={item.name}
                width={64}
                height={64}
                className="h-16 w-16 rounded-xl object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  {item.name}
                </p>
                <p className="text-xs text-slate-500">{item.price}</p>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <span>Qty</span>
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
                  <button
                    onClick={() => removeItem(item.slug)}
                    className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 border-t border-slate-200 pt-4 text-sm">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <Link
            href="/cart"
            className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
          >
            View cart
          </Link>
          <Link
            href="/checkout"
            className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#febd69] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900"
          >
            Checkout
          </Link>
        </div>
      </aside>
    </header>
  );
}
