import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { getAllCategories } from "@/api/services/routemisr.service";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";

export const metadata = { title: "Categories | FreshCart" };

export default async function Categories() {
  const categories = await getAllCategories();

  return (
    <>
      <GreenPageHeader
        crumb="Categories"
        title="All Categories"
        subtitle="Browse our wide range of product categories"
        icon={<Layers size={34} fill="currentColor" />}
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        {!categories || categories.length === 0 ? (
          <p className="my-16 text-center text-gray-500">
            Couldn&apos;t load categories right now. Please refresh the page.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/categories/${category._id}`}
                className="group flex flex-col items-center rounded-2xl border bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg sm:p-4"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </div>

                <h2 className="mt-3 text-center text-sm font-semibold text-gray-900 transition-colors group-hover:text-green-600 sm:text-base">
                  {category.name}
                </h2>

                <span className="mt-1 mb-1 flex items-center gap-1 text-xs text-green-600 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  View Subcategories <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
