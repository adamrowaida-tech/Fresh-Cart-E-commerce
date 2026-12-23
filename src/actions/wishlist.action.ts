"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/auth";
import { ProductType } from "@/api/services/types/product.type";

const WISHLIST_URL = "https://ecommerce.routemisr.com/api/v1/wishlist";

export type WishlistResult = {
  ok: boolean;
  message: string;
};

async function getToken() {
  const session = await getServerSession(authOptions);
  return session?.accessToken;
}

const NOT_LOGGED_IN: WishlistResult = {
  ok: false,
  message: "Please sign in first",
};

export async function getWishlist(): Promise<ProductType[] | undefined> {
  const token = await getToken();
  if (!token) return undefined;

  try {
    const res = await fetch(WISHLIST_URL, {
      headers: { token },
      cache: "no-store",
    });
    if (!res.ok) return undefined;

    const data = await res.json();
    return Array.isArray(data.data) ? (data.data as ProductType[]) : [];
  } catch {
    return undefined;
  }
}

export async function getWishlistIds(): Promise<string[]> {
  const items = await getWishlist();
  return items?.map((p) => p._id) ?? [];
}

/* ---------- إضافة منتج ---------- */
export async function addToWishlist(
  productId: string,
): Promise<WishlistResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(WISHLIST_URL, {
      method: "POST",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();

    if (!res.ok) {
      return { ok: false, message: data.message || "Couldn't add to wishlist" };
    }

    revalidatePath("/wishlist");
    return { ok: true, message: "Added to wishlist" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

/* ---------- حذف منتج ---------- */
export async function removeFromWishlist(
  productId: string,
): Promise<WishlistResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${WISHLIST_URL}/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();

    if (!res.ok) {
      return {
        ok: false,
        message: data.message || "Couldn't remove from wishlist",
      };
    }

    revalidatePath("/wishlist");
    return { ok: true, message: "Removed from wishlist" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}
