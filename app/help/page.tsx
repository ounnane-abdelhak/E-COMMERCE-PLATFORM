import Link from "next/link";

const supportTopics = [
  {
    title: "Track your order",
    description: "See delivery milestones and current shipment status.",
    href: "/orders",
  },
  {
    title: "Returns & refunds",
    description: "Start a return and track refund progress.",
    href: "/returns",
  },
  {
    title: "Payment methods",
    description: "Manage cards and understand payment options.",
    href: "/credit-cards",
  },
  {
    title: "Delivery issues",
    description: "Get support for delayed, missing, or damaged items.",
    href: "/shipping",
  },
  {
    title: "Account security",
    description: "Review profile and account access settings.",
    href: "/account",
  },
  {
    title: "Prime Studio",
    description: "Membership perks, billing help, and trial support.",
    href: "/contact-support?topic=prime-studio",
  },
];

export default function HelpPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Customer service
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          How can we help?
        </h1>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        {supportTopics.map((topic) => (
          <div
            key={topic.title}
            className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <p className="text-lg font-semibold text-slate-900">{topic.title}</p>
            <p className="mt-2 text-sm text-slate-600">{topic.description}</p>
            <Link
              href={topic.href}
              className="mt-4 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
            >
              Open
            </Link>
          </div>
        ))}
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Contact us
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">Live chat</p>
            <p className="mt-2 text-xs text-slate-600">Agents online 24/7</p>
            <Link
              href="/contact-support?channel=chat"
              className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
            >
              Start chat
            </Link>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">Call us</p>
            <p className="mt-2 text-xs text-slate-600">1-800-ECOMMERCE</p>
            <Link
              href="/contact-support?channel=phone"
              className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
            >
              Request callback
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
