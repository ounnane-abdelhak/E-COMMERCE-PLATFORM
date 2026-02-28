const cardOptions = [
  "Digital delivery",
  "Print at home",
  "Mail a gift card",
  "Corporate gifting",
];

export default function GiftCardsPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Gift Cards
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Give the gift of choice
        </h1>
      </div>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          {cardOptions.map((option) => (
            <div key={option} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-900">{option}</p>
              <p className="mt-2 text-xs text-slate-600">
                Flexible denominations and instant delivery.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
