import { Suspense } from "react";
import { Package } from "lucide-react";
import {
  getAllBrands,
  getAllCategories,
  getEveryProduct,
} from "@/api/services/routemisr.service";
import ProductCart from "../_components/ProductCart/ProductCart";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";
import ShopFilters from "../_components/ShopFilters/ShopFilters";
import Pagination from "../_components/Pagination/Pagination";

const PAGE_SIZE = 12;

type SearchParams = {
  q?: string;
  category?: string;
  brand?: string;
  sort?: string;
  page?: string;
};

export const metadata = { title: "Shop | FreshCart" };

export default async function Shop(props: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await props.searchParams;

  const [products, categories, brands] = await Promise.all([
    getEveryProduct(),
    getAllCategories(),
    getAllBrands(),
  ]);

  if (!products) {
    return (
      <p className="my-16 text-center text-gray-500">
        Couldn&apos;t load products right now. Please refresh the page.
      </p>
    );
  }

  const q = sp.q?.trim().toLowerCase();

  let filtered = products.filter((p) => {
    if (sp.category && p.category?._id !== sp.category) return false;
    if (sp.brand && p.brand?._id !== sp.brand) return false;
    if (q && !p.title.toLowerCase().includes(q)) return false;
    return true;
  });

  const priceOf = (p: (typeof products)[number]) =>
    p.priceAfterDiscount > 0 ? p.priceAfterDiscount : p.price;

  if (sp.sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => priceOf(a) - priceOf(b));
  } else if (sp.sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => priceOf(b) - priceOf(a));
  } else if (sp.sort === "rating") {
    filtered = [...filtered].sort(
      (a, b) => b.ratingsAverage - a.ratingsAverage,
    );
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, Number(sp.page) || 1), totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  return (
    <>
      <GreenPageHeader
        crumb="All Products"
        title="All Products"
        subtitle="Explore our complete product collection"
        icon={<Package size={34} />}
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        <Suspense fallback={null}>
          <ShopFilters categories={categories ?? []} brands={brands ?? []} />
        </Suspense>

        <p className="my-5 text-gray-600">
          Showing {visible.length} of {filtered.length}{" "}
          {filtered.length === 1 ? "product" : "products"}
        </p>

        {visible.length === 0 ? (
          <div className="my-16 text-center">
            <p className="text-lg font-medium text-gray-800">
              No products match your filters
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Try a different search or clear the filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 md:grid-cols-4 xl:grid-cols-5">
            {visible.map((product) => (
              <ProductCart key={product.id} product={product} />
            ))}
          </div>
        )}

        <Pagination
          current={currentPage}
          total={totalPages}
          basePath="/shop"
          searchParams={sp}
        />
      </main>
    </>
  );
}
