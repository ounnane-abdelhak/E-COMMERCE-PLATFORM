"use client";

import Image from "next/image";
import { useState } from "react";

type ProductGalleryProps = {
  images: string[];
  name: string;
};

export default function ProductGallery({ images, name }: ProductGalleryProps) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="grid gap-4 sm:grid-cols-[0.25fr_0.75fr]">
      <div className="space-y-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(image)}
            className={`h-16 w-full overflow-hidden rounded-2xl border ${
              active === image ? "border-[#2563eb]" : "border-slate-200"
            }`}
          >
            <Image
              src={image}
              alt={`${name} thumbnail`}
              width={120}
              height={64}
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>
      <div className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white">
        <Image
          src={active}
          alt={name}
          fill
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
          Hover to zoom
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-700">
          Gallery
        </div>
      </div>
    </div>
  );
}
