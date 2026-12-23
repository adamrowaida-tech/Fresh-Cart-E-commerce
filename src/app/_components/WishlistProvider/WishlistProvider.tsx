"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "@/components/ui/toast";
import {
  addToWishlist,
  getWishlistIds,
  removeFromWishlist,
} from "@/actions/wishlist.action";

type WishlistContextType = {
  ids: Set<string>;
  count: number;
  toggle: (productId: string) => Promise<void>;
};

const WishlistContext = createContext<WishlistContextType>({
  ids: new Set(),
  count: 0,
  toggle: async () => {},
});

export function useWishlist() {
  return useContext(WishlistContext);
}

export default function WishlistProvider({
  children,
}: {
  children: ReactNode;
}) {
  const { status } = useSession();
  const router = useRouter();
  const [ids, setIds] = useState<Set<string>>(new Set());

  const load = useCallback(async () => {
    const list = await getWishlistIds();
    setIds(new Set(list));
  }, []);

  useEffect(() => {
    if (status !== "authenticated") {
      setIds(new Set());
      return;
    }

    load();
    window.addEventListener("wishlist-updated", load);
    return () => window.removeEventListener("wishlist-updated", load);
  }, [status, load]);

  function setLiked(productId: string, liked: boolean) {
    setIds((prev) => {
      const next = new Set(prev);
      if (liked) next.add(productId);
      else next.delete(productId);
      return next;
    });
  }

  async function toggle(productId: string) {
    if (status === "loading") return;

    if (status !== "authenticated") {
      toast.add({ type: "error", description: "Please sign in first" });
      router.push("/login");
      return;
    }

    const wasLiked = ids.has(productId);
    setLiked(productId, !wasLiked); 

    const res = wasLiked
      ? await removeFromWishlist(productId)
      : await addToWishlist(productId);

    if (res.ok) {
      toast.add({ type: "success", description: res.message });
    } else {
      setLiked(productId, wasLiked); // نرجّع لو فشلت
      toast.add({ type: "error", description: res.message });
    }
  }

  return (
    <WishlistContext.Provider value={{ ids, count: ids.size, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}
