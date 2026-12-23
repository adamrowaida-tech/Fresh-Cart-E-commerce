import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { getAllBrands } from "@/api/services/routemisr.service";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";

export const metadata = { title: "Brands | FreshCart" };

export default async function Brands() {
  const brands = await getAllBrands();

  return (
    <>
      <GreenPageHeader
        theme="purple"
        crumb="Brands"
        title="Top Brands"
        subtitle="Shop from your favorite brands"
        icon={<Tag size={34} fill="currentColor" />}
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        {!brands || brands.length === 0 ? (
          <p className="my-16 text-center text-gray-500">
            Couldn&apos;t load brands right now. Please refresh the page.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand) => (
              <Link
                key={brand._id}
                href={`/brands/${brand._id}`}
                className="group flex flex-col items-center rounded-2xl border bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg sm:p-4"
              >
                <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-gray-50 p-4">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    loading="lazy"
                    className="max-h-full max-w-full rounded-md bg-white object-contain"
                  />
                </div>

                <h2 className="mt-3 text-center text-sm font-medium text-gray-900 transition-colors group-hover:text-violet-600 sm:text-base">
                  {brand.name}
                </h2>

                <span className="mt-1 mb-1 flex items-center gap-1 text-xs text-violet-600 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                  View Products <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
