"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingCart, Zap } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { addToCart } from "@/actions/cart.action";

export default function ProductPurchase({
  productId,
  price,
  stock,
}: {
  productId: string;
  price: number;
  stock: number;
}) {
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [isPending, startTransition] = useTransition();

  const inStock = stock > 0;
  const total = (price * qty).toFixed(2);

  function submit(goToCart: boolean) {
    startTransition(async () => {
      const res = await addToCart(productId, qty);

      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        window.dispatchEvent(new Event("cart-updated"));
        if (goToCart) router.push("/cart");
      } else {
        toast.add({ type: "error", description: res.message });
        if (res.message === "Please sign in first") router.push("/login");
      }
    });
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-gray-700">Quantity</p>
      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-lg border">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={!inStock || qty <= 1}
            className="flex size-11 items-center justify-center text-gray-600 transition-colors hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} />
          </button>
          <span className="w-12 text-center font-medium">
            {inStock ? qty : 0}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(stock, q + 1))}
            disabled={!inStock || qty >= stock}
            className="flex size-11 items-center justify-center text-gray-600 transition-colors hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
          </button>
        </div>
        <span className="text-sm text-gray-500">{stock} available</span>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl bg-gray-50 px-4 py-4">
        <span className="font-medium text-gray-700">Total Price:</span>
        <span className="text-xl font-bold text-green-600 sm:text-2xl">
          {inStock ? total : "0.00"} EGP
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => submit(false)}
          disabled={!inStock || isPending}
          className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <ShoppingCart size={18} />
          {isPending ? "Adding..." : "Add to Cart"}
        </button>
        <button
          type="button"
          onClick={() => submit(true)}
          disabled={!inStock || isPending}
          className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-slate-900 font-semibold text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Zap size={18} />
          Buy Now
        </button>
      </div>
    </div>
  );
}
