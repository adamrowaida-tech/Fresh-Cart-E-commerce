"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { addToCart } from "@/actions/cart.action";

export default function AddBtn({ productId }: { productId: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function handleAdd() {
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2500);

    startTransition(async () => {
      const res = await addToCart(productId);

      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        router.refresh();
        window.dispatchEvent(new Event("cart-updated"));
      } else {
        setAdded(false);
        if (timer.current) clearTimeout(timer.current);
        toast.add({ type: "error", description: res.message });
        if (res.message === "Please sign in first") router.push("/login");
      }
    });
  }

  return (
    <Button
      type="button"
      aria-label={added ? "Added to cart" : "Add to cart"}
      onClick={handleAdd}
      disabled={isPending}
      className={`size-8 shrink-0 cursor-pointer rounded-full transition-colors ${
        added
          ? "bg-[#15803d] hover:bg-[#15803d]"
          : "bg-[#16a34a] hover:bg-[#15803d]"
      }`}
    >
      {added ? <Check size={16} /> : "+"}
    </Button>
  );
}
