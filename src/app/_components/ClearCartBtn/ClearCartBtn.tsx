"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { clearCart } from "@/actions/cart.action";

export default function ClearCartBtn() {
  const [isPending, startTransition] = useTransition();

  function handleClear() {
    if (!window.confirm("Remove all items from your cart?")) return;

    startTransition(async () => {
      const res = await clearCart();
      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        window.dispatchEvent(new Event("cart-updated"));
      } else {
        toast.add({ type: "error", description: res.message });
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClear}
      disabled={isPending}
      className="flex cursor-pointer items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Trash2 size={14} />
      {isPending ? "Clearing..." : "Clear all items"}
    </button>
  );
}