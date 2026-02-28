import Link from "next/link";

const footerColumns = [
  {
    title: "Get to Know Us",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "About", href: "/about" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    title: "Make Money",
    links: [
      { label: "Sell products", href: "/sell" },
      { label: "Affiliate program", href: "/affiliate-program" },
      { label: "Advertise", href: "/advertise" },
      { label: "B2B", href: "/b2b" },
    ],
  },
  {
    title: "Payment",
    links: [
      { label: "Credit cards", href: "/credit-cards" },
      { label: "Reload balance", href: "/reload-balance" },
      { label: "Gift cards", href: "/gift-cards" },
      { label: "Currency", href: "/currency" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Your orders", href: "/orders" },
      { label: "Returns", href: "/returns" },
      { label: "Shipping", href: "/shipping" },
      { label: "Contact support", href: "/contact-support" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-slate-200 bg-gradient-to-b from-[#121d2b] via-[#0f172a] to-[#0b1220] text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/60">
              E-COMMERCE Platform
            </p>
            <p className="mt-2 text-2xl font-semibold">
              Commerce experience built for speed and trust
            </p>
          </div>
          <Link
            href="/about"
            className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition hover:bg-white/20"
          >
            Learn more
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-6 py-10 md:grid-cols-2 lg:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-white">{col.title}</p>
              <div className="mt-3 flex flex-col gap-2 text-xs text-white/70">
                {col.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-6 text-xs text-white/70">
          <span>E-COMMERCE 2026. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-3 uppercase tracking-[0.2em]">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/accessibility" className="transition hover:text-white">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
