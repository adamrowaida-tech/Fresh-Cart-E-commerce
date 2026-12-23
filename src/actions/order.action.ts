"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/auth";
import { getCart } from "./cart.action";
import { OrderType } from "@/api/services/types/order.type";

const ORDERS_URL = "https://ecommerce.routemisr.com/api/v1/orders";

export type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
};

export type OrderResult = {
  ok: boolean;
  message: string;
  redirectUrl?: string;
};

type Prepared = { error?: string; token?: string; cartId?: string };

async function prepare(): Promise<Prepared> {
  const session = await getServerSession(authOptions);
  const token = session?.accessToken;
  if (!token) return { error: "Please sign in first" };

  const cart = await getCart();
  if (!cart?.cartId || cart.data.products.length === 0) {
    return { error: "Your cart is empty" };
  }

  return { token, cartId: cart.cartId };
}

/* ---------- دفع كاش ---------- */
export async function createCashOrder(
  shippingAddress: ShippingAddress,
): Promise<OrderResult> {
  const ctx = await prepare();
  if (ctx.error || !ctx.token || !ctx.cartId) {
    return { ok: false, message: ctx.error ?? "Something went wrong" };
  }

  try {
    const res = await fetch(`${ORDERS_URL}/${ctx.cartId}`, {
      method: "POST",
      headers: { token: ctx.token, "Content-Type": "application/json" },
      body: JSON.stringify({ shippingAddress }),
    });
    const data = await res.json();

    if (!res.ok || data.status !== "success") {
      return { ok: false, message: data.message || "Couldn't place order" };
    }

    revalidatePath("/cart");
    return { ok: true, message: "Order placed successfully" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

/* ---------- دفع أونلاين (Stripe) ---------- */
export async function createOnlineOrder(
  shippingAddress: ShippingAddress,
): Promise<OrderResult> {
  const ctx = await prepare();
  if (ctx.error || !ctx.token || !ctx.cartId) {
    return { ok: false, message: ctx.error ?? "Something went wrong" };
  }

  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";

  try {
    const res = await fetch(
      `${ORDERS_URL}/checkout-session/${ctx.cartId}?url=${baseUrl}`,
      {
        method: "POST",
        headers: { token: ctx.token, "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress }),
      },
    );
    const data = await res.json();

    if (!res.ok || !data.session?.url) {
      return {
        ok: false,
        message: data.message || "Couldn't start online payment",
      };
    }

    return {
      ok: true,
      message: "Redirecting to payment...",
      redirectUrl: data.session.url,
    };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}
/* ---------- طلباتي ---------- */
function getUserIdFromToken(token: string): string | undefined {
  try {
    const payload = token.split(".")[1];
    const json = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return json.id;
  } catch {
    return undefined;
  }
}

export async function getMyOrders(): Promise<OrderType[] | undefined> {
  const session = await getServerSession(authOptions);
  const token = session?.accessToken;
  if (!token) return undefined;

  const userId = getUserIdFromToken(token);
  if (!userId) return undefined;

  try {
    const res = await fetch(`${ORDERS_URL}/user/${userId}`, {
      headers: { token },
      cache: "no-store",
    });
    if (!res.ok) return undefined;

    const data = await res.json();
    const list = Array.isArray(data) ? data : data.data;
    return Array.isArray(list) ? list : [];
  } catch {
    return undefined;
  }
}
