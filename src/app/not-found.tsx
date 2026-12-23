import NotFoundActions from "./_components/NotFoundActions/NotFoundActions";
import Link from "next/link";
import { Apple, Carrot, Leaf, Sprout, ShoppingCart } from "lucide-react";

const destinations = [
  { label: "All Products", href: "/shop", highlight: true },
  { label: "Categories", href: "/categories" },
  { label: "Today's Deals", href: "/shop?sort=price-asc" },
  { label: "Contact Us", href: "/contact" },
];

const floaters = [
  { icon: Apple, className: "left-[6%] top-[14%] size-7" },
  { icon: Carrot, className: "right-[8%] top-[24%] size-7 rotate-45" },
  { icon: Apple, className: "left-[16%] top-[58%] size-5" },
  { icon: Leaf, className: "left-[8%] bottom-[16%] size-8" },
  { icon: Carrot, className: "right-[9%] top-[50%] size-6" },
  { icon: Sprout, className: "right-[6%] bottom-[10%] size-9" },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-linear-to-b from-white to-green-50/40 px-4 py-16">
      {floaters.map(({ icon: Icon, className }, i) => (
        <Icon
          key={i}
          aria-hidden
          className={`pointer-events-none absolute hidden text-green-300/70 sm:block ${className}`}
        />
      ))}

      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        <div className="relative">
          <div className="flex size-32 items-center justify-center rounded-3xl bg-white shadow-xl shadow-green-200/50 sm:size-40">
            <ShoppingCart
              className="size-14 text-green-300 sm:size-16"
              fill="currentColor"
            />
          </div>
          <span className="absolute -right-5 -top-4 flex size-14 items-center justify-center rounded-full border-4 border-white bg-green-600 text-base font-extrabold text-white shadow-lg sm:size-16 sm:text-lg">
            404
          </span>
        </div>

        <div className="mt-6 flex items-center gap-2" aria-hidden>
          <span className="size-2 rounded-full bg-green-500" />
          <span className="h-2 w-5 rounded-b-full border-b-2 border-green-500" />
          <span className="size-2 rounded-full bg-green-500" />
        </div>

        <h1 className="mt-8 text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Oops! Nothing Here
        </h1>
        <p className="mt-4 max-w-md text-gray-500">
          Looks like this page went out of stock! Don&apos;t worry, there&apos;s
          plenty more fresh content to explore.
        </p>

        <NotFoundActions />

        <div className="mt-10 w-full rounded-2xl border bg-white p-5 shadow-sm">
          <p className="mb-3 text-xs font-medium tracking-widest text-gray-400">
            POPULAR DESTINATIONS
          </p>
          <ul className="flex flex-wrap justify-center gap-2.5">
            {destinations.map(({ label, href, highlight }) => (
              <li key={label}>
                <Link
                  href={href}
                  className={`block rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    highlight
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}