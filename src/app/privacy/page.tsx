import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Cookie,
  Database,
  Lock,
  Mail,
  Share2,
  ShieldCheck,
  UserCheck,
  UserCog,
} from "lucide-react";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";

export const metadata = { title: "Privacy Policy | FreshCart" };

type Item = { label?: string; text: string };

type Article = {
  icon: LucideIcon;
  title: string;
  items?: Item[];
  paragraph?: string;
  email?: string;
};

const articles: Article[] = [
  {
    icon: Database,
    title: "Information We Collect",
    items: [
      {
        label: "Personal Data:",
        text: "Name, email address, phone number, and shipping address.",
      },
      {
        label: "Payment Data:",
        text: "Credit card information processed securely through our payment providers.",
      },
      {
        label: "Technical Data:",
        text: "IP address, browser type, device information, and access times.",
      },
      {
        label: "Usage Data:",
        text: "Pages viewed, products browsed, and actions taken within our platform.",
      },
    ],
  },
  {
    icon: UserCog,
    title: "How We Use Your Information",
    items: [
      { text: "To process and fulfill your orders." },
      { text: "To send order confirmations and shipping updates." },
      { text: "To provide customer support and respond to inquiries." },
      { text: "To improve our products, services, and user experience." },
      { text: "To send promotional communications (with your consent)." },
    ],
  },
  {
    icon: Lock,
    title: "Data Protection",
    items: [
      {
        text: "We implement industry-standard encryption (SSL/TLS) for all data transfers.",
      },
      {
        text: "Payment information is processed by PCI-compliant payment providers.",
      },
      {
        text: "We conduct regular security audits and vulnerability assessments.",
      },
      {
        text: "Access to personal data is restricted to authorized personnel only.",
      },
    ],
  },
  {
    icon: Share2,
    title: "Information Sharing",
    items: [
      {
        text: "We do not sell, trade, or rent your personal information to third parties.",
      },
      {
        text: "We may share data with trusted service providers who assist in our operations.",
      },
      {
        text: "We may disclose information when required by law or to protect our rights.",
      },
    ],
  },
  {
    icon: UserCheck,
    title: "Your Rights",
    items: [
      { label: "Access:", text: "Request a copy of your personal data." },
      {
        label: "Rectification:",
        text: "Request correction of inaccurate data.",
      },
      { label: "Erasure:", text: "Request deletion of your personal data." },
      {
        label: "Portability:",
        text: "Request your data in a portable format.",
      },
      {
        label: "Opt-out:",
        text: "Unsubscribe from marketing communications at any time.",
      },
    ],
  },
  {
    icon: Cookie,
    title: "Cookies",
    items: [
      {
        text: "We use cookies to enhance your browsing experience and remember preferences.",
      },
      {
        text: "You can control cookie settings through your browser preferences.",
      },
      {
        text: "Disabling cookies may affect the functionality of certain features.",
      },
    ],
  },
  {
    icon: Clock,
    title: "Data Retention",
    paragraph:
      "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.",
  },
  {
    icon: Mail,
    title: "Contact Us",
    paragraph:
      "For questions about this Privacy Policy or to exercise your rights, contact our Data Protection Officer at",
    email: "privacy@freshcart.com",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <GreenPageHeader
        crumb="Privacy Policy"
        title="Privacy Policy"
        subtitle="Last updated: February 2026"
        icon={<ShieldCheck size={34} fill="currentColor" />}
      />

      <main className="mx-auto my-8 w-[92%] sm:w-[90%] xl:max-w-7xl">
        <section className="flex gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 sm:p-6">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
            <ShieldCheck size={20} fill="currentColor" />
          </span>
          <div>
            <h2 className="font-bold text-gray-900">Your Privacy Matters</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">
              This Privacy Policy describes how FreshCart collects, uses, and
              protects your personal information when you use our services. We
              are committed to ensuring that your privacy is protected.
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
                    <Icon size={20} fill="currentColor" />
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
                    {items.map((item, i) => (
                      <li
                        key={item.text}
                        className="flex items-start gap-3 text-sm text-gray-600"
                      >
                        <span className="mt-0.5 shrink-0 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-bold text-green-600">
                          {index + 1}.{i + 1}
                        </span>
                        <span>
                          {item.label && (
                            <strong className="font-semibold text-gray-900">
                              {item.label}{" "}
                            </strong>
                          )}
                          {item.text}
                        </span>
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
            href="/terms"
            className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700"
          >
            View Terms of Service <ArrowRight size={15} />
          </Link>
        </div>
      </main>
    </>
  );
}
