"use client";

import { ReactNode, useState } from "react";
import {
  Check,
  FileText,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import Stars from "@/api/services/Stars/Stars";
import { ProductType } from "@/api/services/types/product.type";
import { toast } from "@/components/ui/toast";

type TabKey = "details" | "reviews" | "shipping";

const features = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

const distribution = [
  { stars: 5, percent: 25 },
  { stars: 4, percent: 60 },
  { stars: 3, percent: 25 },
  { stars: 2, percent: 5 },
  { stars: 1, percent: 5 },
];

const shippingPoints = [
  "Free shipping on orders over $50",
  "Standard delivery: 3-5 business days",
  "Express delivery available (1-2 business days)",
  "Track your order in real-time",
];

const returnPoints = [
  "30-day hassle-free returns",
  "Full refund or exchange available",
  "Free return shipping on defective items",
  "Easy online return process",
];

function InfoRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-200/70 py-2.5 text-sm last:border-b-0">
      <span className="text-gray-500">{label}</span>
      <span className="text-right font-medium text-gray-900">{value}</span>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  points,
}: {
  icon: ReactNode;
  title: string;
  points: string[];
}) {
  return (
    <div className="rounded-xl bg-linear-to-br from-green-50 to-emerald-100/60 p-5">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
          {icon}
        </span>
        <h4 className="font-bold text-gray-900">{title}</h4>
      </div>
      <ul className="space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-2.5 text-sm text-gray-700"
          >
            <Check size={15} className="mt-0.5 shrink-0 text-green-600" />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProductTabs({ product }: { product: ProductType }) {
  const [active, setActive] = useState<TabKey>("details");

  const tabs: { key: TabKey; label: string; icon: ReactNode }[] = [
    {
      key: "details",
      label: "Product Details",
      icon: <FileText size={15} fill="currentColor" />,
    },
    {
      key: "reviews",
      label: `Reviews (${product.ratingsQuantity})`,
      icon: <Star size={15} fill="currentColor" />,
    },
    {
      key: "shipping",
      label: "Shipping & Returns",
      icon: <Truck size={15} fill="currentColor" />,
    },
  ];

  const subcategory = product.subcategory?.[0];

  return (
    <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <div role="tablist" className="flex overflow-x-auto border-b">
        {tabs.map((tab) => {
          const selected = active === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.key)}
              className={`flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-5 py-4 text-sm font-medium transition-colors ${
                selected
                  ? "border-green-600 bg-green-50/60 text-green-600"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="p-5 sm:p-6">
        {/* ===== Product Details ===== */}
        {active === "details" && (
          <div>
            <h3 className="font-bold text-gray-900">About this Product</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-gray-50 p-4">
                <h4 className="mb-2 text-sm font-semibold text-gray-900">
                  Product Information
                </h4>
                <InfoRow label="Category" value={product.category?.name} />
                {subcategory && (
                  <InfoRow label="Subcategory" value={subcategory.name} />
                )}
                {product.brand && (
                  <InfoRow label="Brand" value={product.brand.name} />
                )}
                <InfoRow label="Items Sold" value={`${product.sold}+ sold`} />
              </div>

              <div className="rounded-xl bg-gray-50 p-4">
                <h4 className="mb-2 text-sm font-semibold text-gray-900">
                  Key Features
                </h4>
                <ul className="space-y-2.5 pt-1">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <Check size={14} className="shrink-0 text-green-600" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ===== Reviews ===== */}
        {active === "reviews" && (
          <div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
              <div className="flex shrink-0 flex-col items-center sm:w-44">
                <span className="text-5xl font-bold text-gray-900">
                  {product.ratingsAverage}
                </span>
                <div className="mt-2">
                  <Stars rating={product.ratingsAverage} />
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Based on {product.ratingsQuantity} reviews
                </p>
              </div>

              <ul className="flex-1 space-y-3">
                {distribution.map(({ stars, percent }) => (
                  <li key={stars} className="flex items-center gap-3 text-sm">
                    <span className="w-12 shrink-0 text-gray-600">
                      {stars} star
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <span
                        className="block h-full rounded-full bg-amber-400"
                        style={{ width: `${percent}%` }}
                      />
                    </span>
                    <span className="w-10 shrink-0 text-right text-gray-600">
                      {percent}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col items-center border-t pt-8 text-center">
              <Star size={40} className="text-gray-300" fill="currentColor" />
              <p className="mt-3 text-sm text-gray-600">
                Customer reviews will be displayed here.
              </p>
              <button
                type="button"
                onClick={() =>
                  toast.add({
                    type: "error",
                    description: "Reviews aren't available yet",
                  })
                }
                className="mt-4 cursor-pointer text-sm font-medium text-green-600 hover:underline"
              >
                Write a Review
              </button>
            </div>
          </div>
        )}

        {/* ===== Shipping & Returns ===== */}
        {active === "shipping" && (
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard
                icon={<Truck size={20} fill="currentColor" />}
                title="Shipping Information"
                points={shippingPoints}
              />
              <InfoCard
                icon={<RotateCcw size={20} />}
                title="Returns & Refunds"
                points={returnPoints}
              />
            </div>

            <div className="flex items-start gap-4 rounded-xl bg-gray-50 p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                <ShieldCheck size={22} fill="currentColor" />
              </span>
              <div>
                <h4 className="font-bold text-gray-900">
                  Buyer Protection Guarantee
                </h4>
                <p className="mt-1 text-sm text-gray-600">
                  Get a full refund if your order doesn&apos;t arrive or
                  isn&apos;t as described. We ensure your shopping experience is
                  safe and secure.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
