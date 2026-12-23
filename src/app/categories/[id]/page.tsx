import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderOpen } from "lucide-react";
import {
  getAllCategories,
  getEveryProduct,
  getSubcategories,
} from "@/api/services/routemisr.service";
import GreenPageHeader from "../../_components/GreenPageHeader/GreenPageHeader";
import ProductCart from "../../_components/ProductCart/ProductCart";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ sub?: string }>;
};

export async function generateMetadata(props: Pick<Props, "params">) {
  const { id } = await props.params;
  const categories = await getAllCategories();
  const category = categories?.find((c) => c._id === id);
  return {
    title: category ? `${category.name} | FreshCart` : "Category | FreshCart",
  };
}

export default async function CategoryPage(props: Props) {
  const { id } = await props.params;
  const { sub } = await props.searchParams;

  const [categories, subcategories] = await Promise.all([
    getAllCategories(),
    getSubcategories(id),
  ]);

  const category = categories?.find((c) => c._id === id);
  if (!category) notFound();

  const subs = subcategories ?? [];
  const activeSub = sub ? subs.find((s) => s._id === sub) : undefined;

  const showProducts = !!activeSub || subs.length === 0;

  let visible: Awaited<ReturnType<typeof getEveryProduct>> = [];
  if (showProducts) {
    const products = (await getEveryProduct()) ?? [];
    const inCategory = products.filter((p) => p.category?._id === id);
    visible = activeSub
      ? inCategory.filter((p) =>
          p.subcategory?.some((s) => s._id === activeSub._id),
        )
      : inCategory;
  }

  const subtitle = activeSub
    ? `Browse ${activeSub.name} products`
    : showProducts
      ? `Explore ${category.name} products`
      : "Choose a subcategory to browse products";

  const backClass =
    "mb-5 inline-flex items-center gap-2 text-sm text-gray-600 transition-colors hover:text-green-600";

  return (
    <>
      <GreenPageHeader
        parent={{ label: "Categories", href: "/categories" }}
        crumb={category.name}
        title={category.name}
        subtitle={subtitle}
        icon={
          <img
            src={category.image}
            alt={category.name}
            className="size-12 rounded-lg bg-white object-cover sm:size-14"
          />
        }
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        {!showProducts && (
          <>
            <Link href="/categories" className={backClass}>
              <ArrowLeft size={16} /> Back to Categories
            </Link>

            <h2 className="mb-5 font-semibold text-gray-900">
              {subs.length}{" "}
              {subs.length === 1 ? "Subcategory" : "Subcategories"} in{" "}
              {category.name}
            </h2>

            <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {subs.map((s) => (
                <Link
                  key={s._id}
                  href={`/categories/${id}?sub=${s._id}`}
                  className="group flex min-h-36 flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                >
                  <span className="flex size-14 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <FolderOpen size={26} fill="currentColor" />
                  </span>
                  <h3 className="mt-4 font-semibold text-gray-900 transition-colors group-hover:text-green-600">
                    {s.name}
                  </h3>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* ===== المنتجات ===== */}
        {showProducts && (
          <>
            <Link
              href={activeSub ? `/categories/${id}` : "/categories"}
              className={backClass}
            >
              <ArrowLeft size={16} />
              {activeSub ? `Back to ${category.name}` : "Back to Categories"}
            </Link>

            {visible.length === 0 ? (
              <div className="my-16 text-center">
                <p className="text-lg font-medium text-gray-800">
                  No products found here yet
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Check back soon or browse our other categories.
                </p>
              </div>
            ) : (
              <>
                <p className="mb-5 text-gray-600">
                  Showing {visible.length}{" "}
                  {visible.length === 1 ? "product" : "products"}
                </p>

                <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 md:grid-cols-4 xl:grid-cols-5">
                  {visible.map((product) => (
                    <ProductCart key={product.id} product={product} />
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}
