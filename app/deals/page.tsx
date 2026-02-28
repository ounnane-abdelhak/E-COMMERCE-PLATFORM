import Image from "next/image";
import { deals, products } from "../data/catalog";
import ProductCard from "../components/ProductCard";

export default function DealsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Deals
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Today&apos;s top savings
        </h1>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {deals.map((deal) => (
          <div
            key={deal.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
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
          </div>
        ))}
      </section>

      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Deal picks</h2>
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Updated hourly
          </span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 8).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
