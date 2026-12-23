"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BrandType, CategoryType } from "@/api/services/types/product.type";
import { Search } from "lucide-react";

const selectClass =
  "h-10 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-green-600";

export default function ShopFilters({
  categories,
  brands,
}: {
  categories: CategoryType[];
  brands: BrandType[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get("q") ?? "");

  function update(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function clearAll() {
    setQ("");
    router.push(pathname);
  }

  const hasFilters = searchParams.toString().length > 0;

  return (
    <div className="space-y-3 rounded-xl border bg-gray-50 p-3 sm:p-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          update("q", q.trim());
        }}
        className="relative"
      >
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products..."
          className="h-11 w-full rounded-lg border border-gray-200 bg-white pl-4 pr-12 text-sm outline-none focus:border-green-600"
        />
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-1.5 top-1.5 flex size-8 items-center justify-center rounded-md bg-green-600 text-white hover:bg-green-700"
        >
          <Search size={15} />
        </button>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          aria-label="Category"
          value={searchParams.get("category") ?? ""}
          onChange={(e) => update("category", e.target.value)}
          className={selectClass}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Brand"
          value={searchParams.get("brand") ?? ""}
          onChange={(e) => update("brand", e.target.value)}
          className={selectClass}
        >
          <option value="">All brands</option>
          {brands.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Sort"
          value={searchParams.get("sort") ?? ""}
          onChange={(e) => update("sort", e.target.value)}
          className={selectClass}
        >
          <option value="">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top rated</option>
        </select>

        <button
          type="button"
          onClick={clearAll}
          disabled={!hasFilters}
          className="h-10 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 transition-colors hover:border-green-600 hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear filters
        </button>
      </div>
    </div>
  );
}