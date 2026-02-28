import { products } from "../data/catalog";
import ProductCard from "../components/ProductCard";

export default function NewReleasesPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          New releases
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Fresh drops across every category
        </h1>
      </div>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(2, 10).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
