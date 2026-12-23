"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/auth";
import { CartResponse } from "@/api/services/types/cart.type";

const CART_URL = "https://ecommerce.routemisr.com/api/v1/cart";

export type ActionResult = {
  ok: boolean;
  message: string;
  numOfCartItems?: number;
};

type AddCartResponse = {
  status: string;
  message: string;
  numOfCartItems: number;
  data: { products: { count: number; product: string | { _id: string } }[] };
};

async function getToken() {
  const session = await getServerSession(authOptions);
  return session?.accessToken;
}

const NOT_LOGGED_IN: ActionResult = {
  ok: false,
  message: "Please sign in first",
};

/* ---------- عرض الـ cart ---------- */
export async function getCart(): Promise<CartResponse | undefined> {
  const token = await getToken();
  if (!token) return undefined;

  try {
    const res = await fetch(CART_URL, {
      headers: { token },
      cache: "no-store",
    });
    if (!res.ok) return undefined;
    return (await res.json()) as CartResponse;
  } catch {
    return undefined;
  }
}

/* ---------- إضافة منتج ---------- */
export async function addToCart(
  productId: string,
  quantity = 1,
): Promise<ActionResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(CART_URL, {
      method: "POST",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    const data = (await res.json()) as AddCartResponse;

    if (!res.ok) {
      return { ok: false, message: data.message || "Couldn't add to cart" };
    }

    let numOfCartItems = data.numOfCartItems;

    if (quantity > 1) {
      const item = data.data.products.find((p) =>
        typeof p.product === "string"
          ? p.product === productId
          : p.product._id === productId,
      );
      if (item) {
        const target = item.count + (quantity - 1);
        const updated = await updateCartItem(productId, target);
        if (!updated.ok) return updated;
        numOfCartItems = updated.numOfCartItems ?? numOfCartItems;
      }
    }

    revalidatePath("/cart");
    return { ok: true, message: "Added to cart", numOfCartItems };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

export async function updateCartItem(
  productId: string,
  count: number,
): Promise<ActionResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${CART_URL}/${productId}`, {
      method: "PUT",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify({ count }),
    });
    const data = await res.json();

    if (!res.ok) {
      return { ok: false, message: data.message || "Couldn't update cart" };
    }

    revalidatePath("/cart");
    return {
      ok: true,
      message: "Cart updated",
      numOfCartItems: data.numOfCartItems,
    };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

/* ---------- حذف منتج ---------- */
export async function removeCartItem(productId: string): Promise<ActionResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${CART_URL}/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();

    if (!res.ok) {
      return { ok: false, message: data.message || "Couldn't remove item" };
    }

    revalidatePath("/cart");
    return {
      ok: true,
      message: "Item removed",
      numOfCartItems: data.numOfCartItems,
    };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

/* ---------- تفريغ الـ cart ---------- */
export async function clearCart(): Promise<ActionResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(CART_URL, {
      method: "DELETE",
      headers: { token },
    });

    if (!res.ok) return { ok: false, message: "Couldn't clear cart" };

    revalidatePath("/cart");
    return { ok: true, message: "Cart cleared", numOfCartItems: 0 };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}
export async function getCartCount(): Promise<number> {
  const cart = await getCart();
  return cart?.numOfCartItems ?? 0;
}
