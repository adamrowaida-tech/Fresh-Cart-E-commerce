"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import {
  CircleUserRound,
  Heart,
  LogOut,
  MapPin,
  Package,
  Settings,
  User,
} from "lucide-react";

const menuLinks = [
  { label: "My Profile", href: "/profile", icon: User },
  { label: "My Orders", href: "/allorders", icon: Package },
  { label: "My Wishlist", href: "/wishlist", icon: Heart },
  { label: "Addresses", href: "/profile/addresses", icon: MapPin },
  { label: "Settings", href: "/profile/settings", icon: Settings },
];

export default function UserMenu() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-label="Account menu"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center text-gray-700 transition-colors hover:text-green-600"
      >
        <CircleUserRound size={24} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-xl border bg-white shadow-lg"
        >
          <div className="flex items-center gap-3 border-b px-4 py-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CircleUserRound size={22} />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {session?.user?.name}
              </p>
              <p className="truncate text-xs text-gray-500">
                {session?.user?.email}
              </p>
            </div>
          </div>

          <nav className="py-2">
            {menuLinks.map(({ label, href, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-green-50 hover:text-green-600"
              >
                <Icon size={16} className="text-gray-400" />
                {label}
              </Link>
            ))}
          </nav>

          <div className="border-t py-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-sm text-red-500 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}