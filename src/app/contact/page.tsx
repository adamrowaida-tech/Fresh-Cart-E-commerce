import Link from "next/link";
import { Clock, Headset, HelpCircle, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import GreenPageHeader from "../_components/GreenPageHeader/GreenPageHeader";
import ContactForm from "../_components/ContactForm/ContactForm";

export const metadata = { title: "Contact Us | FreshCart" };

const socials = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Twitter", icon: FaTwitter },
  { label: "Instagram", icon: FaInstagram },
  { label: "LinkedIn", icon: FaLinkedinIn },
];

function InfoCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 rounded-2xl border bg-white p-5 shadow-sm">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
        {icon}
      </span>
      <div className="min-w-0 text-sm text-gray-500">
        <h3 className="mb-1 font-semibold text-gray-900">{title}</h3>
        {children}
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <GreenPageHeader
        crumb="Contact Us"
        title="Contact Us"
        subtitle="We'd love to hear from you. Get in touch with our team."
        icon={<Headset size={34} />}
      />

      <main className="mx-auto my-8 grid w-[92%] gap-6 sm:w-[90%] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:max-w-7xl">
        <aside className="space-y-4">
          <InfoCard icon={<Phone size={18} />} title="Phone">
            <p>Mon-Fri from 8am to 6pm</p>
            <a
              href="tel:+18001234567"
              className="mt-1 inline-block font-medium text-green-600 hover:underline"
            >
              +1 (800) 123-4567
            </a>
          </InfoCard>

          <InfoCard icon={<Mail size={18} />} title="Email">
            <p>We&apos;ll respond within 24 hours</p>
            <a
              href="mailto:support@freshcart.com"
              className="mt-1 inline-block break-all font-medium text-green-600 hover:underline"
            >
              support@freshcart.com
            </a>
          </InfoCard>

          <InfoCard icon={<MapPin size={18} />} title="Office">
            <p>123 Commerce Street</p>
            <p>New York, NY 10001</p>
            <p>United States</p>
          </InfoCard>

          <InfoCard icon={<Clock size={18} />} title="Business Hours">
            <p>Monday - Friday: 8am - 6pm</p>
            <p>Saturday: 9am - 4pm</p>
            <p>Sunday: Closed</p>
          </InfoCard>

          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Follow Us
            </h3>
            <div className="flex gap-2.5">
              {socials.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-green-600 hover:text-white"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <ContactForm />

          <div className="flex items-start gap-4 rounded-2xl border border-green-100 bg-green-50 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
              <HelpCircle size={18} />
            </span>
            <div className="text-sm">
              <h3 className="font-semibold text-gray-900">
                Looking for quick answers?
              </h3>
              <p className="mt-1 text-gray-500">
                Check out our Help Center for frequently asked questions about
                orders, shipping, returns, and more.
              </p>
              <Link
                href="#"
                className="mt-2 inline-block font-medium text-green-600 hover:underline"
              >
                Visit Help Center →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
