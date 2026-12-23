import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import {
  FaCreditCard,
  FaEnvelope,
  FaFacebookF,
  FaHeadset,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaTruck,
  FaTwitter,
  FaUndo,
  FaYoutube,
} from "react-icons/fa";
import { getAllCategories } from "@/api/services/routemisr.service";

type FooterLink = { label: string; href: string };

const perks = [
  { icon: FaTruck, title: "Free Shipping", text: "On orders over 500 EGP" },
  { icon: FaUndo, title: "Easy Returns", text: "14-day return policy" },
  { icon: FaShieldAlt, title: "Secure Payment", text: "100% secure checkout" },
  { icon: FaHeadset, title: "24/7 Support", text: "Contact us anytime" },
];

const accountLinks: FooterLink[] = [
  { label: "My Account", href: "/profile/addresses" },
  { label: "Order History", href: "/allorders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Shopping Cart", href: "/cart" },
  { label: "Sign In", href: "/login" },
  { label: "Create Account", href: "/register" },
];

const supportLinks: FooterLink[] = [
  { label: "Contact Us", href: "/contact" },
  { label: "Help Center", href: "/help" },
  { label: "Shipping Info", href: "/shipping" },
  { label: "Returns & Refunds", href: "/returns" },
  { label: "Track Order", href: "/track-order" },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/cookie-policy" },
];

const socials = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Twitter", icon: FaTwitter },
  { label: "Instagram", icon: FaInstagram },
  { label: "YouTube", icon: FaYoutube },
];

const payments = ["Visa", "Mastercard", "PayPal"];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) {
  return (
    <div>
      <h3 className="mb-5 text-lg font-semibold text-white">{title}</h3>
      <ul className="space-y-3 text-sm">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-slate-300 transition-colors hover:text-green-400"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function Footer() {
  const categories = await getAllCategories();

  const wanted = ["Electronics", "Men's Fashion", "Women's Fashion"];
  const categoryLinks: FooterLink[] = wanted.flatMap((name) => {
    const category = categories?.find((c) => c.name === name);
    return category
      ? [{ label: name, href: `/shop?category=${category._id}` }]
      : [];
  });

  const shopLinks: FooterLink[] = [
    { label: "All Products", href: "/shop" },
    { label: "Categories", href: "/categories" },
    { label: "Brands", href: "/brands" },
    ...categoryLinks,
  ];

  return (
    <footer className="mt-16">
      <section className="w-full border-t border-green-100 bg-green-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-slate-900 text-slate-300">
        <div className="mx-auto grid w-[92%] grid-cols-1 gap-x-6 gap-y-10 py-12 sm:w-[90%] md:grid-cols-2 lg:grid-cols-6 ">
          <div className="md:col-span-2 md:pr-6 lg:pr-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5"
            >
              <ShoppingCart className="text-green-600" size={24} />
              <span className="text-2xl font-bold text-slate-900">
                FreshCart
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed">
              FreshCart is your one-stop destination for quality products. From
              fashion to electronics, we bring you the best brands at
              competitive prices with a seamless shopping experience.
            </p>

            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a
                  href="tel:+18001234567"
                  className="flex items-center gap-3 hover:text-green-400"
                >
                  <FaPhoneAlt size={14} className="text-green-500" />
                  +1 (800) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-3 hover:text-green-400"
                >
                  <FaEnvelope size={14} className="text-green-500" />
                  support@freshcart.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt size={14} className="text-green-500" />
                123 Commerce Street, New York, NY 10001
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {socials.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-green-600 hover:text-white"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop" links={shopLinks} />
          <FooterColumn title="Account" links={accountLinks} />
          <FooterColumn title="Support" links={supportLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>

        <div className="border-t border-slate-800">
          <div className="mx-auto flex w-[92%] flex-col items-center justify-between gap-3 py-5 text-sm sm:w-[90%] sm:flex-row xl:max-w-7xl">
            <p className="text-slate-400">
              © {new Date().getFullYear()} FreshCart. All rights reserved.
            </p>
            <ul className="flex items-center gap-5 text-slate-400">
              {payments.map((name) => (
                <li key={name} className="flex items-center gap-2">
                  <FaCreditCard size={14} />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </footer>
  );
}
