"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, MapPin, Settings } from "lucide-react";

const links = [
  { label: "My Addresses", href: "/profile/addresses", icon: MapPin },
  { label: "Settings", href: "/profile/settings", icon: Settings },
];

export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="My account"
      className="overflow-hidden rounded-xl border bg-white shadow-sm"
    >
      <h2 className="border-b px-4 py-4 text-sm font-bold text-gray-900">
        My Account
      </h2>

      <ul className="space-y-1 p-2">
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  active
                    ? "bg-green-50 font-medium text-green-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${
                    active
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  <Icon size={15} />
                </span>
                <span className="flex-1">{label}</span>
                <ChevronRight
                  size={14}
                  className={active ? "text-green-600" : "text-gray-400"}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
