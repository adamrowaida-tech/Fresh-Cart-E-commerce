import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { Banknote, CreditCard, MapPin, Package, ShoppingBag } from "lucide-react";
import { authOptions } from "@/auth";
import { getMyOrders } from "@/actions/order.action";
import PageHeader from "../_components/PageHeader/PageHeader";

export const metadata = { title: "My Orders | FreshCart" };

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function AllOrders() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const fetched = await getMyOrders();

  if (!fetched) {
    return (
      <p className="my-16 text-center text-gray-500">
        Couldn&apos;t load your orders right now. Please refresh the page.
      </p>
    );
  }

  
  const orders = [...fetched].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  if (orders.length === 0) {
    return (
      <main className="mx-auto my-20 flex w-[92%] max-w-md flex-col items-center text-center">
        <span className="flex size-24 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
          <Package size={40} />
        </span>
        <h1 className="mt-8 text-2xl font-bold text-gray-900">No orders yet</h1>
        <p className="mt-2 text-sm text-gray-500">
          When you place orders, they&apos;ll appear here so you can track them.
        </p>
        <Link
          href="/shop"
          className="mt-6 flex items-center gap-2 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white shadow-lg shadow-green-600/30 transition-colors hover:bg-green-700"
        >
          <ShoppingBag size={18} /> Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto my-6 w-[92%] sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "My Orders" }]}
        title="My Orders"
        icon={<Package size={22} />}
        subtitle={
          <>
            You have{" "}
            <span className="font-semibold text-green-600">
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </span>
          </>
        }
      />

      <div className="space-y-5">
        {orders.map((order) => {
          const isCash = order.paymentMethodType === "cash";
          return (
            <article
              key={order._id}
              className="overflow-hidden rounded-xl border bg-white shadow-sm"
            >
              {/* الهيدر */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 px-4 py-3 sm:px-5">
                <div>
                  <p className="font-bold text-gray-900">Order #{order.id}</p>
                  <p className="text-xs text-gray-500">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span
                    className={`rounded-full px-3 py-1 ${
                      order.isPaid
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {order.isPaid ? "Paid" : "Payment pending"}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 ${
                      order.isDelivered
                        ? "bg-green-100 text-green-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {order.isDelivered ? "Delivered" : "Processing"}
                  </span>
                </div>
              </div>

              {/* المنتجات */}
              <ul className="divide-y px-4 sm:px-5">
                {order.cartItems.map((item) => (
                  <li key={item._id} className="flex items-center gap-3 py-3">
                    <img
                      src={item.product.imageCover}
                      alt={item.product.title}
                      className="size-14 shrink-0 rounded-lg border bg-white object-contain p-0.5 sm:size-16"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/productdetails/${item.product._id}`}
                        className="line-clamp-1 text-sm font-medium text-gray-900 hover:text-green-600"
                      >
                        {item.product.title}
                      </Link>
                      <p className="text-xs text-gray-500">
                        {item.count} × {item.price} EGP
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {item.count * item.price} EGP
                    </span>
                  </li>
                ))}
              </ul>

              {/* الفوتر */}
              <div className="flex flex-wrap items-end justify-between gap-3 border-t px-4 py-3 sm:px-5">
                <div className="space-y-1 text-xs text-gray-500">
                  <p className="flex items-center gap-1.5">
                    {isCash ? (
                      <Banknote size={13} className="text-green-600" />
                    ) : (
                      <CreditCard size={13} className="text-green-600" />
                    )}
                    {isCash ? "Cash on delivery" : "Paid online"}
                  </p>
                  {order.shippingAddress && (
                    <p className="flex items-start gap-1.5">
                      <MapPin size={13} className="mt-0.5 text-green-600" />
                      <span>
                        {order.shippingAddress.details},{" "}
                        {order.shippingAddress.city}
                      </span>
                    </p>
                  )}
                </div>

                <p className="text-right">
                  <span className="block text-[10px] uppercase text-gray-400">
                    Total
                  </span>
                  <span className="text-xl font-bold text-green-600">
                    {order.totalOrderPrice}{" "}
                    <span className="text-xs font-normal text-gray-400">
                      EGP
                    </span>
                  </span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}