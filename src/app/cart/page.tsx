import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import {
  ArrowLeft,
  Lock,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Truck,
  Tag,
} from "lucide-react";
import { authOptions } from "@/auth";
import { getCart } from "@/actions/cart.action";
import PageHeader from "../_components/PageHeader/PageHeader";
import CartRow from "../_components/CartRow/CartRow";
import ClearCartBtn from "../_components/ClearCartBtn/ClearCartBtn";

export const metadata = { title: "Cart | FreshCart" };

export default async function CartPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const cart = await getCart();
  const items = cart?.data?.products ?? [];
  const total = cart?.data?.totalCartPrice ?? 0;
  const count = cart?.numOfCartItems ?? items.length;

  if (items.length === 0) {
    return (
      <main className="mx-auto my-16 flex w-[92%] max-w-md flex-col items-center gap-4 text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <ShoppingCart size={36} />
        </span>
        <h1 className="text-2xl font-bold text-gray-900">Your cart is empty</h1>
        <p className="text-gray-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/shop"
          className="mt-2 rounded-lg bg-green-600 px-6 py-2.5 font-medium text-white hover:bg-green-700"
        >
          Start shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto my-6 w-[92%] sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Shopping Cart" }]}
        title="Shopping Cart"
        icon={<ShoppingCart size={22} />}
        subtitle={
          <>
            You have{" "}
            <span className="font-semibold text-green-600">
              {count} {count === 1 ? "item" : "items"}
            </span>{" "}
            in your cart
          </>
        }
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <CartRow key={item._id} item={item} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
            <Link
              href="/shop"
              className="flex items-center gap-1.5 text-sm font-medium text-green-600 hover:underline"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
            <ClearCartBtn />
          </div>
        </section>

        {/* summary */}
        <aside className="h-fit overflow-hidden rounded-xl border bg-white shadow-sm lg:sticky lg:top-4">
          {" "}
          <div className="bg-linear-to-r from-green-600 to-green-700 px-5 py-4 text-white">
            <h2 className="flex items-center gap-2 font-bold">
              <ShoppingBag size={16} /> Order Summary
            </h2>
            <p className="mt-0.5 text-xs text-green-100">
              {count} {count === 1 ? "item" : "items"} in your cart
            </p>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Truck size={16} />
              </span>
              <div>
                <p className="text-sm font-semibold text-green-700">
                  Free Shipping!
                </p>
                <p className="text-xs text-green-600">
                  You qualify for free delivery
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-b border-dashed pb-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-900">{total.toLocaleString("en-US")} EGP</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
            </div>

            <div className="mt-4 flex items-end justify-between">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="text-2xl font-bold text-gray-900">
                {total.toLocaleString("en-US")}{" "}
                <span className="text-xs font-normal text-gray-400">EGP</span>
              </span>
            </div>

            <button
              type="button"
              className="mt-5 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg font-bold border border-dashed border-gray-300 text-sm text-gray-600 transition-colors hover:border-green-600 hover:text-green-600"
            >
              <Tag size={14} /> Apply Promo Code
            </button>

            <Link
              href="/checkout"
              className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-green-600 to-green-700 font-semibold text-white shadow-md transition hover:brightness-95"
            >
              <Lock size={16} /> Secure Checkout
            </Link>
            <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-gray-500">
              <span className="flex items-center gap-1">
                <ShieldCheck size={12} className="text-green-600" /> Secure
                Payment
              </span>
              <span className="h-3 w-px bg-gray-200" />
              <span className="flex items-center gap-1">
                <Truck size={12} className="text-blue-500" /> Fast Delivery
              </span>
            </div>

            <Link
              href="/shop"
              className="mt-4 flex items-center justify-center gap-1.5 text-sm text-green-600 hover:underline"
            >
              <ArrowLeft size={14} /> Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
