import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Home,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import {
  getEveryProduct,
  getSingleProduct,
} from "@/api/services/routemisr.service";
import Stars from "@/api/services/Stars/Stars";
import ProductGallery from "../../_components/ProductGallery/ProductGallery";
import ProductPurchase from "../../_components/ProductPurchase/ProductPurchase";
import ProductTabs from "../../_components/ProductTabs/ProductTabs";
import ProductCart from "../../_components/ProductCart/ProductCart";
import RelatedProducts from "../../_components/RelatedProducts/RelatedProducts";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata(props: Props) {
  const { id } = await props.params;
  const product = await getSingleProduct(id);
  return {
    title: product ? `${product.title} | FreshCart` : "Product | FreshCart",
    description: product?.description?.slice(0, 150),
  };
}

const perks = [
  { icon: Truck, title: "Free Delivery", text: "Orders over $50" },
  { icon: RotateCcw, title: "30 Days Return", text: "Money back" },
  { icon: ShieldCheck, title: "Secure Payment", text: "100% Protected" },
];

export default async function ProductDetails(props: Props) {
  const { id } = await props.params;

  const [product, allProducts] = await Promise.all([
    getSingleProduct(id),
    getEveryProduct(),
  ]);

  if (!product) notFound();

  const hasDiscount = product.priceAfterDiscount > 0;
  const finalPrice = hasDiscount ? product.priceAfterDiscount : product.price;
  const savePercent = hasDiscount
    ? Math.round((1 - product.priceAfterDiscount / product.price) * 100)
    : 0;
  const inStock = product.quantity > 0;
  const subcategory = product.subcategory?.[0];

  const related = (allProducts ?? [])
    .filter(
      (p) => p.category?._id === product.category?._id && p.id !== product.id,
    )
    .slice(0, 10);

  const crumbLink = "text-gray-500 hover:text-green-600";

  return (
    <main className="mx-auto my-6 w-[92%] sm:w-[90%] xl:max-w-6xl">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm"
      >
        <Link href="/" aria-label="Home" className={crumbLink}>
          <Home size={14} />
        </Link>
        <ChevronRight size={12} className="text-gray-300" />
        <Link
          href={`/categories/${product.category._id}`}
          className={crumbLink}
        >
          {product.category.name}
        </Link>
        {subcategory && (
          <>
            <ChevronRight size={12} className="text-gray-300" />
            <Link
              href={`/categories/${product.category._id}?sub=${subcategory._id}`}
              className={crumbLink}
            >
              {subcategory.name}
            </Link>
          </>
        )}
        <ChevronRight size={12} className="text-gray-300" />
        <span className="line-clamp-1 font-medium text-gray-900">
          {product.title}
        </span>
      </nav>

      <div className="grid gap-6 md:grid-cols-3 md:gap-8">
        {/* Images */}
        <div className="md:col-span-1">
          <div className="rounded-2xl border bg-white p-3">
            <ProductGallery
              cover={product.imageCover}
              images={product.images}
              title={product.title}
            />
          </div>
        </div>

        {/* Details */}
        <div className="rounded-2xl border bg-white p-5 sm:p-6 md:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
              {product.category.name}
            </span>
            {product.brand && (
              <span className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
                {product.brand.name}
              </span>
            )}
          </div>

          <h1 className="my-3 text-2xl font-bold text-gray-900 sm:text-3xl">
            {product.title}
          </h1>

          <div className="flex items-center gap-2">
            <Stars rating={product.ratingsAverage} />
            <span className="text-sm text-gray-500">
              {product.ratingsAverage} ({product.ratingsQuantity} reviews)
            </span>
          </div>

          <div className="my-5 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {finalPrice} EGP
            </span>
            {hasDiscount && (
              <>
                <span className="text-base text-gray-400 line-through">
                  {product.price} EGP
                </span>
                <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                  Save {savePercent}%
                </span>
              </>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium ${
              inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
            }`}
          >
            <span
              className={`size-2 rounded-full ${
                inStock ? "bg-green-500" : "bg-red-500"
              }`}
            />
            {inStock ? "In Stock" : "Out of Stock"}
          </span>

          <p className="my-5 line-clamp-3 border-y py-4 text-sm leading-relaxed text-gray-600">
            {product.description}
          </p>

          <ProductPurchase
            productId={product.id}
            price={finalPrice}
            stock={product.quantity}
          />

          {/* المميزات */}
          <ul className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-3">
            {perks.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <Icon size={16} />
                </span>
                <div className="text-xs">
                  <p className="font-semibold text-gray-900">{title}</p>
                  <p className="text-gray-500">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-8">
        <ProductTabs product={product} />
      </div>

      {related.length > 0 && (
        <RelatedProducts>
          {related.map((p) => (
            <ProductCart key={p.id} product={p} />
          ))}
        </RelatedProducts>
      )}
    </main>
  );
}
