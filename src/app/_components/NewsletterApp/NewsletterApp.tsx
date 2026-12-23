import { Leaf, Mail, Smartphone, Star, Tag, Truck } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import NewsletterForm from "../NewsletterForm/NewsletterForm";

const perks = [
  { icon: Leaf, label: "Fresh Picks Weekly" },
  { icon: Truck, label: "Free Delivery Codes" },
  { icon: Tag, label: "Members-Only Deals" },
];

const stores = [
  { icon: FaApple, small: "DOWNLOAD ON", name: "App Store" },
  { icon: FaGooglePlay, small: "GET IT ON", name: "Google Play" },
];

export default function NewsletterApp() {
  return (
    <section className="mx-auto my-16 w-[92%] sm:w-[90%] xl\:max-w-[1400px]\">
      <div className="overflow-hidden rounded-3xl border border-green-100 bg-linear-to-br from-green-50 via-white to-green-50/40 p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
          {/* ===== Newsletter ===== */}
          <div className="lg:border-r lg:border-green-100 lg:pr-10">
            <div className="flex items-center gap-3">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
                <Mail size={24} />
              </span>
              <div>
                <p className="text-sm font-bold tracking-wide text-green-700">
                  NEWSLETTER
                </p>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="mt-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
              Get the Freshest Updates{" "}
              <span className="text-green-600">Delivered Free</span>
            </h2>
            <p className="mt-3 text-gray-500">
              Weekly recipes, seasonal offers &amp; exclusive member perks.
            </p>

            <ul className="mt-5 flex flex-wrap gap-3 xl:flex-nowrap">
              {perks.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 whitespace-nowrap rounded-full border bg-white py-1.5 pl-1.5 pr-4 text-sm text-gray-700 shadow-sm"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Icon size={14} />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>

          {/* ===== Mobile App ===== */}
          <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-slate-800 to-emerald-950 p-6 text-white shadow-xl sm:p-8">
            <span
              aria-hidden
              className="absolute -right-16 -top-16 size-56 rounded-full bg-emerald-500/10 blur-2xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <Smartphone size={12} /> MOBILE APP
              </span>

              <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
                Shop Faster on Our App
              </h2>
              <p className="mt-3 text-sm text-slate-300">
                Get app-exclusive deals &amp; 15% off your first order.
              </p>

              <div className="mt-6 space-y-3">
                {stores.map(({ icon: Icon, small, name }) => (
                  <a
                    key={name}
                    href="#"
                    className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3 transition-colors hover:bg-white/10"
                  >
                    <Icon size={26} />
                    <span className="leading-tight">
                      <span className="block text-[10px] text-slate-400">
                        {small}
                      </span>
                      <span className="block font-semibold">{name}</span>
                    </span>
                  </a>
                ))}
              </div>

              <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-300">
                <span className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                </span>
                4.9 · 100K+ downloads
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
