import Link from "next/link";

const benefits = [
  "Reach millions of customers",
  "Powerful analytics",
  "Fulfillment support",
  "Advertising tools",
];

export default function SellPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Sell on E-COMMERCE
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Launch your store today
        </h1>
      </div>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4"
            >
              <p className="text-sm font-semibold text-slate-900">{benefit}</p>
              <p className="mt-2 text-xs text-slate-600">
                Tools and services built for scaling.
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/contact-support?topic=seller-onboarding"
            className="inline-flex rounded-full bg-[#131921] px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#0f172a]"
          >
            Start selling
          </Link>
          <Link
            href="/advertise"
            className="inline-flex rounded-full border border-slate-200 px-4 sm:px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 transition hover:border-slate-300"
          >
            Advertising options
          </Link>
        </div>
      </section>
    </main>
  );
}
