import { getAllCategories } from "@/api/services/routemisr.service";
import Link from "next/link";
import SectionTitle from "../SectionTitle/SectionTitle";

export default async function ShopByCategory() {
  const allCategories = await getAllCategories();

  return (
    <section className="mx-auto my-8 sm:my-12 w-[92%] sm:w-[90%]">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SectionTitle first="Shop By" highlight="Category" />

        <Link
          href="/categories"
          className="text-base font-bold text-[#007A55] transition-colors hover:text-[#009966] sm:text-lg"
        >
          View All Categories →
        </Link>
      </div>

      {!allCategories || allCategories.length === 0 ? (
        <p className="text-center text-gray-500">
          Couldn&apos;t load categories right now.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-2 md:grid-cols-3 lg:grid-cols-6">
          {allCategories.map((category) => (
            <Link
              key={category._id}
              href={`/shop?category=${category._id}`}
              className="flex flex-col items-center justify-center gap-3 rounded-xl bg-gray-50 px-2 py-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:px-4 sm:py-6"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="size-16 sm:size-24 md:size-16 lg:size-20 xl:size-24 rounded-full object-cover "
              />
              <h3 className="text-center text-base font-medium text-gray-800 sm:text-lg">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
