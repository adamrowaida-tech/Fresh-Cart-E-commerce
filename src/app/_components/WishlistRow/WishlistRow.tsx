"use client";

import { useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, ShoppingCart, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { addToCart } from "@/actions/cart.action";
import { removeFromWishlist } from "@/actions/wishlist.action";
import { ProductType } from "@/api/services/types/product.type";

export default function WishlistRow({
  product,
  inCart,
}: {
  product: ProductType;
  inCart: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const price =
    product.priceAfterDiscount > 0 ? product.priceAfterDiscount : product.price;

  function handleAdd() {
    startTransition(async () => {
      const res = await addToCart(product._id);
      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        window.dispatchEvent(new Event("cart-updated"));
        router.refresh();
      } else {
        toast.add({ type: "error", description: res.message });
      }
    });
  }

  function handleRemove() {
    startTransition(async () => {
      const res = await removeFromWishlist(product._id);
      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        window.dispatchEvent(new Event("wishlist-updated"));
        router.refresh();
      } else {
        toast.add({ type: "error", description: res.message });
      }
    });
  }

  return (
    <div
      className={`grid items-center gap-3 border-b px-4 py-4 transition-opacity last:border-b-0 md:grid-cols-[1fr_110px_130px_230px] md:px-6 ${
        isPending ? "opacity-60" : ""
      }`}
    >
      {/* product */}
      <div className="flex items-center gap-4">
        <Link
          href={`/productdetails/${product._id}`}
          className="size-16 shrink-0 overflow-hidden rounded-xl border bg-white p-1 sm:size-18"
        >
          <img
            src={product.imageCover}
            alt={product.title}
            className="size-full object-contain"
          />
        </Link>
        <div className="min-w-0">
          <Link
            href={`/productdetails/${product._id}`}
            className="line-clamp-2 font-medium text-gray-900 hover:text-green-600"
          >
            {product.title}
          </Link>
          {product.category?.name && (
            <p className="mt-0.5 text-sm text-gray-400">
              {product.category.name}
            </p>
          )}
        </div>
      </div>

      {/* price */}
      <p className="font-semibold text-gray-900 md:text-center">{price} EGP</p>

      <div className="md:flex md:justify-center">
        {inCart ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            <ShoppingCart size={12} /> In Cart
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
            Not in cart
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 md:justify-end">
        {inCart ? (
          <Link
            href="/cart"
            className="flex h-10 items-center gap-2 rounded-lg bg-gray-100 px-5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
          >
            <Check size={14} /> View Cart
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleAdd}
            disabled={isPending || product.quantity === 0}
            className="flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-green-600 px-5 text-sm font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ShoppingCart size={14} /> Add to Cart
          </button>
        )}
        <button
          type="button"
          aria-label="Remove from wishlist"
          onClick={handleRemove}
          disabled={isPending}
          className="flex size-10 cursor-pointer items-center justify-center rounded-lg border bg-white text-gray-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
