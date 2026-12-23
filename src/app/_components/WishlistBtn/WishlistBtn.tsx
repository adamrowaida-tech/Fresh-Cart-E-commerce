"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "../WishlistProvider/WishlistProvider";

export default function WishlistBtn({
  productId,
  className = "",
}: {
  productId: string;
  className?: string;
}) {
  const { ids, toggle } = useWishlist();
  const liked = ids.has(productId);

  return (
    <button
      type="button"
      aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={liked}
      onClick={() => toggle(productId)}
      className={`flex size-9 cursor-pointer items-center justify-center rounded-full border bg-white shadow-sm transition-colors hover:border-red-200 hover:bg-red-50 ${
        liked ? "text-red-500" : "text-gray-400 hover:text-red-500"
      } ${className}`}
    >
      <Heart size={16} fill={liked ? "currentColor" : "none"} />
    </button>
  );
}
