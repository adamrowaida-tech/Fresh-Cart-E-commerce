"use client";

import { Children, ReactNode, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../SectionTitle/SectionTitle";

const arrowClass =
  "flex size-8 cursor-pointer items-center justify-center rounded-full border bg-white text-gray-600 transition-colors hover:border-green-600 hover:text-green-600";

export default function RelatedProducts({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className="mt-12">
      <div className="mb-5 flex items-center justify-between">
        <SectionTitle first="You May Also" highlight="Like" />
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => scroll(-1)}
            className={arrowClass}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => scroll(1)}
            className={arrowClass}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [scrollbar-none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23%] xl:w-[19%]">
            {child}
          </div>
        ))}
      </div>
    </section>
  );
}
