import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    text: "On orders over 500 EGP",
    color: "bg-blue-50 text-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    text: "100% secure transactions",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    text: "14-day return policy",
    color: "bg-orange-50 text-orange-500",
  },
  {
    icon: Headset,
    title: "24/7 Support",
    text: "Dedicated support team",
    color: "bg-purple-50 text-purple-500",
  },
];

export default function FeaturesStrip() {
  return (
    <section className="bg-gray-50 py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:px-8">
        {features.map(({ icon: Icon, title, text, color }) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm sm:p-5"
          >
            <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-full ${color}`}
            >
              <Icon size={22} />
            </span>
            <div>
              <h3 className="font-semibold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
