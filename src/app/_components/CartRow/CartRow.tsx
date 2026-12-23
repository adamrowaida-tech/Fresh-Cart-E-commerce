"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Check, Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { removeCartItem, updateCartItem } from "@/actions/cart.action";
import { CartItem } from "@/api/services/types/cart.type";

function notifyCartChanged() {
  window.dispatchEvent(new Event("cart-updated"));
}

export default function CartRow({ item }: { item: CartItem }) {
  const [isPending, startTransition] = useTransition();
  const productId = item.product._id;
  const sku = productId.slice(-6).toUpperCase();

  function changeCount(count: number) {
    startTransition(async () => {
      const res = await updateCartItem(productId, count);
      if (res.ok) notifyCartChanged();
      else toast.add({ type: "error", description: res.message });
    });
  }

  function remove() {
    startTransition(async () => {
      const res = await removeCartItem(productId);
      if (res.ok) {
        toast.add({ type: "success", description: "Item removed" });
        notifyCartChanged();
      } else {
        toast.add({ type: "error", description: res.message });
      }
    });
  }

  return (
    <article
      className={`flex gap-3 rounded-xl border bg-white p-3 shadow-sm transition-opacity sm:gap-4 sm:p-4 ${
        isPending ? "opacity-60" : ""
      }`}
    >
      <div className="flex shrink-0 flex-col items-center gap-2">
        <Link
          href={`/productdetails/${productId}`}
          className="block size-20 overflow-hidden rounded-lg border bg-white p-1 sm:size-24"
        >
          <img
            src={item.product.imageCover}
            alt={item.product.title}
            className="size-full object-contain"
          />
        </Link>
        <span className="flex items-center gap-1 rounded-full bg-green-500 px-2 py-0.5 text-[10px] font-medium text-white">
          <Check size={10} /> In Stock
        </span>
      </div>

      {/* details */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div>
          <Link
            href={`/productdetails/${productId}`}
            className="line-clamp-2 font-semibold text-gray-900 hover:text-green-600"
          >
            {item.product.title}
          </Link>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
            {item.product.category?.name && (
              <span className="rounded-full bg-green-50 px-2 py-0.5 font-medium text-green-700">
                {item.product.category.name}
              </span>
            )}
            <span>· SKU: {sku}</span>
          </div>

          <p className="mt-2 text-sm">
            <span className="font-bold text-green-600">{item.price} EGP</span>{" "}
            <span className="text-xs text-gray-400">per unit</span>
          </p>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="flex items-center overflow-hidden rounded-lg border">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => changeCount(item.count - 1)}
              disabled={isPending || item.count <= 1}
              className="flex size-8 cursor-pointer items-center justify-center text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 sm:size-9"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm font-medium sm:w-10">
              {item.count}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => changeCount(item.count + 1)}
              disabled={isPending}
              className="flex size-8 cursor-pointer items-center justify-center bg-green-600 text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 sm:size-9"
            >
              <Plus size={14} />
            </button>
          </div>

          <div className="flex items-end gap-3">
            <div className="text-right">
              <p className="text-[10px] uppercase text-gray-400">Total</p>
              <p className="font-bold text-gray-900">
                {item.price * item.count}{" "}
                <span className="text-xs font-normal text-gray-400">EGP</span>
              </p>
            </div>
            <button
              type="button"
              aria-label="Remove item"
              onClick={remove}
              disabled={isPending}
              className="flex size-9 cursor-pointer items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-100 disabled:cursor-not-allowed"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}