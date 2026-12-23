import Link from "next/link";
import Stars from "@/api/services/Stars/Stars";
import { ProductType } from "@/api/services/types/product.type";
import AddBtn from "../AddBtn/AddBtn";
import ProductCardActions from "../ProductCardActions/ProductCardActions";

export default function ProductCart({ product }: { product: ProductType }) {
  const hasDiscount = product.priceAfterDiscount > 0;
  const savePercent = hasDiscount
    ? Math.round((1 - product.priceAfterDiscount / product.price) * 100)
    : 0;

  return (
    <div className="relative flex h-full flex-col rounded-lg border bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {hasDiscount && savePercent > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded bg-red-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
          -{savePercent}%
        </span>
      )}

      <ProductCardActions productId={product.id} />

      <Link
        href={`/productdetails/${product.id}`}
        className="flex flex-1 flex-col"
      >
        <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-50">
          <img
            src={product.imageCover}
            alt={product.title}
            loading="lazy"
            className="size-full object-cover"
          />
        </div>

        <h3 className="mt-2 text-xs text-slate-500">{product.category.name}</h3>
        <h2 className="line-clamp-1 text-base">{product.title}</h2>

        <div className="mt-1 flex items-center gap-2">
          <Stars rating={product.ratingsAverage} />
          <span className="text-xs text-gray-500 sm:text-sm">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>
      </Link>

      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-2">
          {hasDiscount ? (
            <>
              <span className="text-base font-bold text-[#16a34a] sm:text-lg">
                {product.priceAfterDiscount} EGP
              </span>
              <span className="text-xs text-[#6a7282] line-through sm:text-sm">
                {product.price} EGP
              </span>
            </>
          ) : (
            <span className="text-base font-bold sm:text-lg">
              {product.price} EGP
            </span>
          )}
        </div>
        <AddBtn productId={product.id} />
      </div>
    </div>
  );
}