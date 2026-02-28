"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

type CarouselItem = {
  title: string;
  subtitle?: string;
  price?: string;
  image: string;
  href?: string;
  tag?: string;
};

type CarouselRowProps = {
  title: string;
  items: CarouselItem[];
  cta?: { label: string; href: string };
};

export default function CarouselRow({ title, items, cta }: CarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: "left" | "right") => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <div className="flex items-center gap-3">
          {cta && (
            <Link
              href={cta.href}
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]"
            >
              {cta.label}
            </Link>
          )}
          <button
            onClick={() => scrollBy("left")}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 transition hover:border-slate-300"
          >
            Prev
          </button>
          <button
            onClick={() => scrollBy("right")}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700 transition hover:border-slate-300"
          >
            Next
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
      >
        {items.map((item) => {
          const cardContent = (
            <>
              <div className="relative h-36 overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-900">{item.title}</p>
              {item.subtitle && (
                <p className="mt-1 text-xs text-slate-500">{item.subtitle}</p>
              )}
              {item.price && (
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  {item.price}
                </p>
              )}
              {item.tag && (
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-500">
                  {item.tag}
                </p>
              )}
              {item.href && (
                <p className="mt-3 inline-flex text-xs font-semibold uppercase tracking-[0.2em] text-[#2563eb]">
                  View details
                </p>
              )}
            </>
          );

          if (item.href) {
            return (
              <Link
                key={item.title}
                href={item.href}
                className="group min-w-[220px] flex-1 snap-start rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_18px_26px_-24px_rgba(15,23,42,0.8)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_34px_-22px_rgba(15,23,42,0.45)]"
              >
                {cardContent}
              </Link>
            );
          }

          return (
            <div
              key={item.title}
              className="group min-w-[220px] flex-1 snap-start rounded-[22px] border border-slate-200 bg-white p-4 shadow-[0_18px_26px_-24px_rgba(15,23,42,0.8)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_34px_-22px_rgba(15,23,42,0.45)]"
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
}
