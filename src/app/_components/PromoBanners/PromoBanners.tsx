"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles } from "lucide-react";

const banners = [
  {
    tag: "Deal of the Day",
    tagIcon: Flame,
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    cta: "Shop Now",
    href: "/shop",
    gradient: "from-emerald-500 to-green-700",
    buttonText: "text-green-700",
    from: "-translate-x-24",
    delay: "",
  },
  {
    tag: "New Arrivals",
    tagIcon: Sparkles,
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    cta: "Explore Now",
    href: "/shop",
    gradient: "from-orange-500 via-red-500 to-rose-500",
    buttonText: "text-orange-600",
    from: "translate-x-24",
    delay: "delay-150",
  },
];

export default function PromoBanners() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="overflow-x-hidden py-6">
      <div className="mx-auto grid w-[92%] gap-5 sm:w-[90%] md:grid-cols-2 xl:max-w-7xl">
        {banners.map((b) => {
          const TagIcon = b.tagIcon;
          return (
            <article
              key={b.title}
              className={`relative overflow-hidden rounded-2xl bg-linear-to-br ${b.gradient} p-6 text-white shadow-lg transition-all duration-700 ease-out sm:p-8 motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none ${b.delay} ${
                visible ? "translate-x-0 opacity-100" : `${b.from} opacity-0`
              }`}
            >
              <span
                aria-hidden
                className="absolute -right-12 -top-12 size-44 rounded-full bg-white/10"
              />
              <span
                aria-hidden
                className="absolute -bottom-10 -left-10 size-28 rounded-full bg-white/10"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm">
                  <TagIcon size={13} /> {b.tag}
                </span>

                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                  {b.title}
                </h2>
                <p className="mt-2 text-sm text-white/90 sm:text-base">
                  {b.text}
                </p>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-3xl font-extrabold sm:text-4xl">
                    {b.discount}
                  </span>
                  <span className="text-xs text-white/80">
                    Use code:{" "}
                    <span className="font-bold text-white">{b.code}</span>
                  </span>
                </div>

                <Link
                  href={b.href}
                  className={`mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold ${b.buttonText} shadow-md transition-transform hover:scale-105`}
                >
                  {b.cta} <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
