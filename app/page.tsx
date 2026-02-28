"use client";

import Image from "next/image";
import Link from "next/link";
import CarouselRow from "./components/CarouselRow";
import ProductCard from "./components/ProductCard";
import { curatedRows, deals, products, categories } from "./data/catalog";
import { useCommerce } from "./components/CommerceProvider";

const heroTiles = [
  {
    title: "Work-from-home essentials",
    subtitle: "Ergonomic gear + focus tools",
    href: "/category/office",
  },
  {
    title: "Gaming setup refresh",
    subtitle: "Monitors, chairs, sound",
    href: "/category/electronics",
  },
  {
    title: "Kitchen finds",
    subtitle: "Smart appliances for 2026",
    href: "/category/home-kitchen",
  },
];

const carouselDepartments = categories.map((category) => ({
  title: category.label,
  subtitle: "Shop the drop",
  image: category.image,
  href: `/category/${category.slug}`,
}));

export default function Home() {
  const { recentlyViewed } = useCommerce();
  const recentProducts = recentlyViewed
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));

  const lastViewedCategory = recentProducts[0]?.category;
  const recommendedProducts = lastViewedCategory
    ? products.filter((item) => item.category === lastViewedCategory).slice(0, 6)
    : products.slice(0, 6);

  const recentCarousel = recentProducts.map((product) => ({
    title: product.name,
    subtitle: product.tag,
    price: product.price,
    image: product.image,
    href: `/product/${product.slug}`,
  }));

  const recommendedCarousel = recommendedProducts.map((product) => ({
    title: product.name,
    subtitle: product.tag,
    price: product.price,
    image: product.image,
    href: `/product/${product.slug}`,
  }));

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 py-8">
      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white/80 p-8 shadow-sm backdrop-blur">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            Today&apos;s spotlight
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need for a high-performance workspace.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
            Build your dream setup with curated tech, ergonomic essentials, and
            smart lighting. Deals refresh every 60 minutes.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/deals"
              className="rounded-full bg-[#131921] px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Shop deals
            </Link>
            <Link
              href="/category/office"
              className="rounded-full border border-slate-300 px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
            >
              Build a bundle
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          {heroTiles.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  Featured
                </p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {tile.title}
                </p>
                <p className="mt-1 text-sm text-slate-600">{tile.subtitle}</p>
              </div>
              <span className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
                Explore
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section id="deals" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {deals.map((deal) => (
          <div
            key={deal.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              {deal.tag}
            </p>
            <p className="mt-3 text-lg font-semibold text-slate-900">
              {deal.title}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <p className="text-xs text-slate-500">{deal.note}</p>
                <p className="text-2xl font-semibold text-slate-900">
                  {deal.price}
                </p>
              </div>
              <div className="h-16 w-16 overflow-hidden rounded-2xl">
                <Image
                  src={deal.image}
                  alt={deal.title}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <Link
              href="/deals"
              className="mt-5 inline-flex w-full items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
            >
              Shop now
            </Link>
          </div>
        ))}
      </section>

      <CarouselRow
        title="Top departments"
        items={carouselDepartments}
        cta={{ label: "View all", href: "/category/electronics" }}
      />

      {recentProducts.length > 0 && (
        <CarouselRow
          title="Recently viewed"
          items={recentCarousel}
          cta={{ label: "Keep browsing", href: "/search" }}
        />
      )}

      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Fresh arrivals
            </p>
            <h2 className="text-2xl font-semibold text-slate-900">
              Popular picks for your week
            </h2>
          </div>
          <Link
            href="/new"
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
          >
            View all
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 8).map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>

      <CarouselRow
        title="Recommended for you"
        items={recommendedCarousel}
        cta={{ label: "Browse", href: "/search" }}
      />

      <section className="grid gap-6 lg:grid-cols-2">
        {curatedRows.map((row) => (
          <div
            key={row.label}
            className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">{row.label}</p>
              <Link
                href="/search"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
              >
                View more
              </Link>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {row.items.map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <span className="text-sm text-slate-700">{item}</span>
                  <span className="text-xs text-slate-500">New</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-white via-white to-slate-50 p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Prime Studio
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">
              A membership built for fast shipping and perks.
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Free 2-day delivery, exclusive drops, video streaming, and
              extended returns on thousands of items.
            </p>
          </div>
          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Membership
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">
                $14.99
              </p>
              <p className="text-xs text-slate-500">per month</p>
            </div>
            <Link
              href="/contact-support?topic=prime-studio"
              className="inline-flex items-center justify-center rounded-full bg-[#febd69] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 transition hover:bg-[#f8d08a]"
            >
              Start free trial
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
