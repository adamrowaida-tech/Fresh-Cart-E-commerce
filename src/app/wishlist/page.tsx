import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ArrowLeft, Heart } from "lucide-react";
import { authOptions } from "@/auth";
import { getCart } from "@/actions/cart.action";
import { getWishlist } from "@/actions/wishlist.action";
import WishlistRow from "../_components/WishlistRow/WishlistRow";

export const metadata = { title: "Wishlist | FreshCart" };

export default async function WishlistPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const [products, cart] = await Promise.all([getWishlist(), getCart()]);

  if (!products) {
    return (
      <p className="my-16 text-center text-gray-500">
        Couldn&apos;t load your wishlist right now. Please refresh the page.
      </p>
    );
  }

  const cartIds = new Set(cart?.data?.products.map((p) => p.product._id));

  return (
    <>
      <header className="border-b bg-white">
        <div className="mx-auto w-[92%] py-5 sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm text-gray-500"
          >
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900">Wishlist</span>
          </nav>

          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Heart size={22} fill="currentColor" />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                My Wishlist
              </h1>
              <p className="text-sm text-gray-500">
                {products.length} {products.length === 1 ? "item" : "items"}{" "}
                saved
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="bg-gray-50/60 py-8">
        <div className="mx-auto w-[92%] sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
          {products.length === 0 ? (
            <div className="my-12 flex flex-col items-center gap-4 text-center">
              <span className="flex size-20 items-center justify-center rounded-full bg-red-50 text-red-400">
                <Heart size={36} />
              </span>
              <h2 className="text-xl font-bold text-gray-900">
                Your wishlist is empty
              </h2>
              <p className="text-gray-500">
                Tap the heart on any product to save it here.
              </p>
              <Link
                href="/shop"
                className="rounded-lg bg-green-600 px-6 py-2.5 font-medium text-white hover:bg-green-700"
              >
                Start shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="overflow-hidden rounded-2xl border bg-white">
                <div className="hidden grid-cols-[1fr_110px_130px_230px] bg-gray-50 px-6 py-4 text-sm text-gray-500 md:grid">
                  <span>Product</span>
                  <span className="text-center">Price</span>
                  <span className="text-center">Status</span>
                  <span className="text-center">Actions</span>
                </div>

                {products.map((product) => (
                  <WishlistRow
                    key={product._id}
                    product={product}
                    inCart={cartIds.has(product._id)}
                  />
                ))}
              </div>

              <Link
                href="/shop"
                className="mt-6 inline-flex items-center gap-2 text-sm text-gray-600 hover:text-green-600"
              >
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
            </>
          )}
        </div>
      </main>
    </>
  );
}