import { notFound } from "next/navigation";
import {
  getAllBrands,
  getEveryProduct,
} from "@/api/services/routemisr.service";
import GreenPageHeader from "../../_components/GreenPageHeader/GreenPageHeader";
import ProductCart from "../../_components/ProductCart/ProductCart";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata(props: Props) {
  const { id } = await props.params;
  const brands = await getAllBrands();
  const brand = brands?.find((b) => b._id === id);
  return { title: brand ? `${brand.name} | FreshCart` : "Brand | FreshCart" };
}

export default async function BrandPage(props: Props) {
  const { id } = await props.params;

  const [brands, products] = await Promise.all([
    getAllBrands(),
    getEveryProduct(),
  ]);

  const brand = brands?.find((b) => b._id === id);
  if (!brand) notFound();

  const brandProducts = (products ?? []).filter((p) => p.brand?._id === id);

  return (
    <>
      <GreenPageHeader
        theme="purple"
        parent={{ label: "Brands", href: "/brands" }}
        crumb={brand.name}
        title={brand.name}
        subtitle={`Shop  ${brand.name} products`}
        icon={
          <img
            src={brand.image}
            alt={brand.name}
            className="size-12 rounded-lg bg-white object-contain p-1 sm:size-14"
          />
        }
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        {brandProducts.length === 0 ? (
          <div className="my-16 text-center">
            <p className="text-lg font-medium text-gray-800">
              No products from this brand yet
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Check back soon or browse our other brands.
            </p>
          </div>
        ) : (
          <>
            <p className="mb-5 text-gray-600">
              Showing {brandProducts.length}{" "}
              {brandProducts.length === 1 ? "product" : "products"}
            </p>

            <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 md:grid-cols-4 xl:grid-cols-5">
              {brandProducts.map((product) => (
                <ProductCart key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </main>
    </>
  );
}
