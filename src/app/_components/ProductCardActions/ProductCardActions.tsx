"use client";

import Link from "next/link";
import { Eye, RefreshCw } from "lucide-react";
import { toast } from "@/components/ui/toast";
import WishlistBtn from "../WishlistBtn/WishlistBtn";

const iconBtn =
  "flex size-9 cursor-pointer items-center justify-center rounded-full border bg-white text-gray-500 shadow-sm transition-colors hover:border-green-200 hover:bg-green-50 hover:text-green-600";

function CompareBtn() {
  return (
    <button
      type="button"
      aria-label="Compare"
      onClick={() =>
        toast.add({ type: "error", description: "Compare isn't available yet" })
      }
      className={iconBtn}
    >
      <RefreshCw size={16} />
    </button>
  );
}

export default function ProductCardActions({
  productId,
}: {
  productId: string;
}) {
  return (
    <div className="absolute right-3 top-3 z-10 flex flex-col gap-2">
      <WishlistBtn productId={productId} />
      <CompareBtn />
      <Link
        href={`/productdetails/${productId}`}
        aria-label="View product"
        className={iconBtn}
      >
        <Eye size={16} />
      </Link>
    </div>
  );
}
