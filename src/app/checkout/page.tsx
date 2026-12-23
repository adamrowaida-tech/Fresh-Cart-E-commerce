import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { authOptions } from "@/auth";
import { getCart } from "@/actions/cart.action";
import PageHeader from "../_components/PageHeader/PageHeader";
import CheckoutForm from "../_components/CheckoutForm/CheckoutForm";

export const metadata = { title: "Checkout | FreshCart" };

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const cart = await getCart();
  const items = cart?.data?.products ?? [];
  if (items.length === 0) redirect("/cart");

  const total = cart?.data?.totalCartPrice ?? 0;

  return (
    <main className="mx-auto my-6 w-[92%] sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
        title="Complete Your Order"
        subtitle="Review your items and complete your purchase"
        icon={<ClipboardList size={22} />}
        action={
          <Link
            href="/cart"
            className="flex items-center gap-1.5 text-sm font-medium text-green-600 hover:underline"
          >
            <ArrowLeft size={14} /> Back to Cart
          </Link>
        }
      />

      <CheckoutForm items={items} total={total} />
    </main>
  );
}