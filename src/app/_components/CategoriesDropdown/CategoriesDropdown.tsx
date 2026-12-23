"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { CategoryType } from "@/api/services/types/product.type";

const featured = [
  "Electronics",
  "Women's Fashion",
  "Men's Fashion",
  "Beauty & Health",
];

export default function CategoriesDropdown({
  categories,
}: {
  categories: CategoryType[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const picked = featured.flatMap((name) => {
    const category = categories.find((c) => c.name === name);
    return category ? [category] : [];
  });
  const items = picked.length > 0 ? picked : categories.slice(0, 4);

  const itemClass =
    "block px-5 py-3 text-base text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600";

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(e) => {
          if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
          setOpen((o) => !o);
        }}
        className={`flex cursor-pointer items-center gap-1 transition-colors hover:text-green-600 ${
          open ? "text-green-600" : ""
        }`}
      >
        Categories
        <ChevronDown
          size={14}
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 pt-3">
          <div
            role="menu"
            className="w-64 overflow-hidden rounded-xl border bg-white py-2 shadow-lg"
          >
            <Link
              href="/categories"
              role="menuitem"
              onClick={() => setOpen(false)}
              className={itemClass}
            >
              All Categories
            </Link>
            {items.map((category) => (
              <Link
                key={category._id}
                href={`/shop?category=${category._id}`}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={itemClass}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
