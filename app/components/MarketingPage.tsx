import Link from "next/link";

type MarketingStat = {
  label: string;
  value: string;
};

type MarketingSection = {
  title: string;
  body: string;
  items: string[];
};

type MarketingAction = {
  label: string;
  href: string;
  style?: "primary" | "secondary";
};

export type MarketingPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  chips: string[];
  stats: MarketingStat[];
  sections: MarketingSection[];
  actions: MarketingAction[];
};

export default function MarketingPage({
  eyebrow,
  title,
  description,
  chips,
  stats,
  sections,
  actions,
}: MarketingPageContent) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <section className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-8 shadow-[0_24px_40px_-32px_rgba(15,23,42,0.55)]">
        <div className="absolute -right-12 -top-14 h-40 w-40 rounded-full bg-amber-100 blur-2xl" />
        <div className="absolute -bottom-16 left-10 h-40 w-40 rounded-full bg-blue-100 blur-2xl" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
            {eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold text-slate-900 md:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 md:text-base">
            {description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
              {stat.label}
            </p>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {stat.value}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{section.body}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
          Next step
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          {actions.map((action) => (
            <Link
              key={action.href + action.label}
              href={action.href}
              className={
                action.style === "secondary"
                  ? "rounded-full border border-slate-200 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700"
                  : "rounded-full bg-[#131921] px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              }
            >
              {action.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
