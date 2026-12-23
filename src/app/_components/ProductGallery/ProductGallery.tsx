"use client";

import { useState } from "react";

export default function ProductGallery({
  cover,
  images,
  title,
}: {
  cover: string;
  images: string[];
  title: string;
}) {
  const all = [cover, ...images.filter((src) => src !== cover)];
  const [active, setActive] = useState(all[0]);

  return (
    <div className="space-y-3">
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-50">
        <img src={active} alt={title} className="size-full object-cover" />
      </div>

      {all.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none [&::-webkit-scrollbar]:hidden">
          {all.map((src, i) => (
            <button
              key={`${src}-${i}`}
              type="button"
              onClick={() => setActive(src)}
              aria-label={`Show image ${i + 1}`}
              aria-pressed={src === active}
              className={`size-16 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition-colors sm\:size-[68px]\ ${
                src === active
                  ? "border-blue-600"
                  : "border-transparent hover:border-gray-300"
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${i + 1}`}
                loading="lazy"
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
