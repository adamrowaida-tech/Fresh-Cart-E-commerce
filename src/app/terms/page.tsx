import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Contact,
  CreditCard,
  FileText,
  Handshake,
  Mail,
  RotateCcw,
  Scale,
  Truck,
  UserCheck,
} from "lucide-react";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";

export const metadata = { title: "Terms of Service | FreshCart" };

type Article = {
  icon: LucideIcon;
  title: string;
  items?: string[];
  paragraph?: string;
  email?: string;
};

const articles: Article[] = [
  {
    icon: Handshake,
    title: "Acceptance of Terms",
    items: [
      "By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.",
      "If you do not agree to these Terms, you must not access or use the Service.",
      "We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting.",
    ],
  },
  {
    icon: UserCheck,
    title: "User Eligibility",
    items: [
      "The Service is intended for users who are at least eighteen (18) years of age.",
      "By using the Service, you represent and warrant that you are of legal age to form a binding contract.",
      "If you are accessing the Service on behalf of a legal entity, you represent that you have the authority to bind such entity.",
    ],
  },
  {
    icon: Contact,
    title: "Account Registration",
    items: [
      "You may be required to create an account to access certain features of the Service.",
      "You agree to provide accurate, current, and complete information during registration.",
      "You are solely responsible for maintaining the confidentiality of your account credentials.",
      "You agree to notify us immediately of any unauthorized use of your account.",
    ],
  },
  {
    icon: CreditCard,
    title: "Orders and Payments",
    items: [
      "All orders placed through the Service are subject to acceptance and availability.",
      "Prices are subject to change without notice prior to order confirmation.",
      "Payment must be made in full at the time of purchase through approved payment methods.",
      "We reserve the right to refuse or cancel any order at our sole discretion.",
    ],
  },
  {
    icon: Truck,
    title: "Shipping and Delivery",
    items: [
      "Shipping times are estimates only and are not guaranteed.",
      "Risk of loss and title for items purchased pass to you upon delivery to the carrier.",
      "We are not responsible for delays caused by carriers, customs, or other factors beyond our control.",
    ],
  },
  {
    icon: RotateCcw,
    title: "Returns and Refunds",
    items: [
      "Our return policy allows returns within 14 days of delivery for most items.",
      "Products must be unused and in original packaging.",
      "Refunds will be processed within 5-7 business days after receiving the returned item.",
    ],
  },
  {
    icon: Scale,
    title: "Limitation of Liability",
    paragraph:
      "To the maximum extent permitted by applicable law, FreshCart shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.",
  },
  {
    icon: Mail,
    title: "Contact Us",
    paragraph:
      "If you have any questions about these Terms, please contact us at",
    email: "support@freshcart.com",
  },
];

export default function TermsPage() {
  return (
    <>
      <GreenPageHeader
        crumb="Terms of Service"
        title="Terms of Service"
        subtitle="Last updated: February 2026"
        icon={<FileText size={34} fill="currentColor" />}
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        <section className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
            <FileText size={20} fill="currentColor" />
          </span>
          <div>
            <h2 className="font-bold text-amber-900">Important Notice</h2>
            <p className="mt-2 text-sm leading-relaxed text-amber-800 sm:text-base">
              By accessing and using FreshCart, you accept and agree to be
              bound by the terms and provisions of this agreement. Please read
              these terms carefully before using our services.
            </p>
          </div>
        </section>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map(
            ({ icon: Icon, title, items, paragraph, email }, index) => (
              <article
                key={title}
                className="group rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wide text-green-600">
                      ARTICLE {index + 1}
                    </p>
                    <h2 className="text-lg font-bold text-gray-900">{title}</h2>
                  </div>
                </div>

                {items && (
                  <ul className="mt-5 space-y-3">
                    {items.map((text, i) => (
                      <li
                        key={text}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <span className="mt-0.5 shrink-0 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-bold text-green-600">
                          {index + 1}.{i + 1}
                        </span>
                        <span>{text}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {paragraph && (
                  <p className="mt-5 text-sm leading-relaxed text-gray-600">
                    {paragraph}
                    {email && (
                      <>
                        {" "}
                        <a
                          href={`mailto:${email}`}
                          className="font-medium text-green-600 hover:underline"
                        >
                          {email}
                        </a>
                      </>
                    )}
                  </p>
                )}
              </article>
            ),
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-6">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-gray-100 px-5 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200"
          >
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <Link
            href="/privacy"
            className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700"
          >
            View Privacy Policy <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    </>
  );
}