"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Banknote,
  Building2,
  Check,
  CreditCard,
  Home,
  Info,
  Lock,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import { createCashOrder, createOnlineOrder } from "@/actions/order.action";
import { CartItem } from "@/api/services/types/cart.type";

const checkoutSchema = z.object({
  details: z.string().min(5, "Please enter your full address"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
  city: z.string().min(2, "City is required"),
  payment: z.enum(["cash", "online"]),
});

type CheckoutType = z.infer<typeof checkoutSchema>;

const inputClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition-colors focus:border-green-600";

function CardHeader({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="bg-linear-to-r from-green-600 to-green-700 px-5 py-4 text-white">
      <h2 className="flex items-center gap-2 font-bold">
        {icon} {title}
      </h2>
      <p className="mt-0.5 text-xs text-green-100">{subtitle}</p>
    </div>
  );
}

function Field({
  id,
  label,
  icon,
  error,
  children,
  alignTop,
}: {
  id: string;
  label: string;
  icon: ReactNode;
  error?: string;
  children: ReactNode;
  alignTop?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="relative">
        <span
          className={`pointer-events-none absolute left-3.5 text-gray-400 ${
            alignTop ? "top-4" : "top-1/2 -translate-y-1/2"
          }`}
        >
          {icon}
        </span>
        {children}
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

const paymentOptions = [
  {
    value: "cash",
    title: "Cash on Delivery",
    desc: "Pay when your order arrives at your doorstep",
    icon: Banknote,
  },
  {
    value: "online",
    title: "Pay Online",
    desc: "Secure payment with Credit/Debit Card via Stripe",
    icon: CreditCard,
  },
] as const;

export default function CheckoutForm({
  items,
  total,
}: {
  items: CartItem[];
  total: number;
}) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutType>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { details: "", phone: "", city: "", payment: "cash" },
    mode: "onTouched",
  });

  const payment = watch("payment");

  async function onSubmit(data: CheckoutType) {
    const { payment, ...shippingAddress } = data;

    if (payment === "cash") {
      const res = await createCashOrder(shippingAddress);

      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        window.dispatchEvent(new Event("cart-updated"));
        router.push("/allorders");
      } else {
        toast.add({ type: "error", description: res.message });
      }
      return;
    }

    const res = await createOnlineOrder(shippingAddress);

    if (res.ok && res.redirectUrl) {
      window.location.href = res.redirectUrl;
    } else {
      toast.add({ type: "error", description: res.message });
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_280px] sm:items-start lg:grid-cols-3"
    >
      <div className="space-y-6 lg:col-span-2">
        {/* ===== Shipping ===== */}
        <section className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <CardHeader
            icon={<Home size={16} />}
            title="Shipping Address"
            subtitle="Where should we deliver your order?"
          />

          <div className="space-y-5 p-5">
            <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Info size={14} />
              </span>
              <div>
                <p className="text-sm font-medium text-blue-700">
                  Delivery Information
                </p>
                <p className="text-xs text-blue-600">
                  Please ensure your address is accurate for smooth delivery
                </p>
              </div>
            </div>

            <Field
              id="city"
              label="City"
              icon={<Building2 size={16} />}
              error={errors.city?.message}
            >
              <input
                id="city"
                type="text"
                placeholder="e.g. Cairo, Alexandria, Giza"
                autoComplete="address-level2"
                aria-invalid={!!errors.city}
                className={inputClass}
                {...register("city")}
              />
            </Field>

            <Field
              id="details"
              label="Street Address"
              icon={<MapPin size={16} />}
              error={errors.details?.message}
              alignTop
            >
              <textarea
                id="details"
                rows={3}
                placeholder="Street name, building number, floor, apartment..."
                autoComplete="street-address"
                aria-invalid={!!errors.details}
                className="w-full resize-none rounded-lg border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-green-600"
                {...register("details")}
              />
            </Field>

            <Field
              id="phone"
              label="Phone Number"
              icon={<Phone size={16} />}
              error={errors.phone?.message}
            >
              <input
                id="phone"
                type="tel"
                placeholder="01xxxxxxxxx"
                autoComplete="tel"
                aria-invalid={!!errors.phone}
                className={`${inputClass} sm:pr-36`}
                {...register("phone")}
              />
              <span className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 text-[11px] text-gray-400 sm:block">
                Egyptian numbers only
              </span>
            </Field>
          </div>
        </section>

        {/* ===== Payment ===== */}
        <section className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <CardHeader
            icon={<CreditCard size={16} />}
            title="Payment Method"
            subtitle="Choose how you'd like to pay"
          />

          <div className="space-y-3 p-5">
            {paymentOptions.map(({ value, title, desc, icon: Icon }) => {
              const selected = payment === value;
              return (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-green-300 ${
                    selected
                      ? "border-green-500 bg-green-50"
                      : "border-gray-200 hover:border-green-200"
                  }`}
                >
                  <input
                    type="radio"
                    value={value}
                    className="sr-only"
                    {...register("payment")}
                  />
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${
                      selected
                        ? "bg-green-600 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-gray-900">
                      {title}
                    </span>
                    <span className="block text-xs text-gray-500">{desc}</span>
                    {value === "online" && (
                      <span className="mt-1.5 flex gap-1.5 text-[10px] font-bold">
                        <span className="rounded bg-blue-700 px-1.5 py-0.5 text-white">
                          VISA
                        </span>
                        <span className="rounded bg-orange-500 px-1.5 py-0.5 text-white">
                          Mastercard
                        </span>
                        <span className="rounded bg-sky-500 px-1.5 py-0.5 text-white">
                          AMEX
                        </span>
                      </span>
                    )}
                  </span>
                  <span
                    className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${
                      selected
                        ? "border-green-600 bg-green-600 text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {selected && <Check size={14} />}
                  </span>
                </label>
              );
            })}

            <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <ShieldCheck size={16} />
              </span>
              <div>
                <p className="text-sm font-medium text-green-700">
                  Secure &amp; Encrypted
                </p>
                <p className="text-xs text-green-600">
                  Your payment info is protected with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== Order Summary ===== */}
        <aside className="overflow-hidden rounded-xl border bg-white shadow-sm sm:sticky sm:top-4">
        <CardHeader
          icon={<ShoppingBag size={16} />}
          title="Order Summary"
          subtitle={`${items.length} ${items.length === 1 ? "item" : "items"}`}
        />
        <div className="p-5">
          <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li
                key={item._id}
                className="flex items-center gap-3 rounded-lg bg-gray-50 p-2"
              >
                <img
                  src={item.product.imageCover}
                  alt={item.product.title}
                  className="size-12 shrink-0 rounded-md bg-white object-contain p-0.5"
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium text-gray-900">
                    {item.product.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    {item.count} × {item.price} EGP
                  </p>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {item.count * item.price}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t pt-4 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-gray-900">{total} EGP</span>
            </div>
            <div className="flex justify-between">
              <span className="flex items-center gap-1.5">
                <Truck size={14} className="text-gray-400" /> Shipping
              </span>
              <span className="font-semibold text-green-600">FREE</span>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between border-t pt-4">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="text-2xl font-bold text-green-600">
              {total}{" "}
              <span className="text-xs font-normal text-gray-400">EGP</span>
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-green-600 font-semibold text-white shadow-md transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Lock size={16} />
            {isSubmitting
              ? "Processing..."
              : payment === "cash"
                ? "Place Order"
                : "Continue to Payment"}
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
            <span className="flex items-center gap-1">
              <ShieldCheck size={12} className="text-green-600" /> Secure
            </span>
            <span className="flex items-center gap-1">
              <Truck size={12} className="text-blue-500" /> Fast Delivery
            </span>
            <span className="flex items-center gap-1">
              <RotateCcw size={12} className="text-orange-500" /> Easy Returns
            </span>
          </div>
        </div>
      </aside>
    </form>
  );
}
