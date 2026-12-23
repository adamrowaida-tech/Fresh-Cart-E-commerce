"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCartCount } from "@/actions/cart.action";
import { HiMiniUserPlus } from "react-icons/hi2";
import { FiUser } from "react-icons/fi";
import UserMenu from "../UserMenu/UserMenu";
import CategoriesDropdown from "../CategoriesDropdown/CategoriesDropdown";
import { CategoryType } from "@/api/services/types/product.type";
import { useWishlist } from "../WishlistProvider/WishlistProvider";
import {
  Truck,
  Gift,
  Phone,
  Mail,
  User,
  Search,
  Headset,
  Heart,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Package,
  MapPin,
  Settings,
} from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories", hasArrow: true },
  { label: "Brands", href: "/brands" },
];

export default function Navbar({
  categories = [],
}: {
  categories?: CategoryType[];
}) {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const handleLogout = () => signOut({ callbackUrl: "/login" });
  const { count: wishlistCount } = useWishlist();
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const isLoggedIn = !!session;

  useEffect(() => {
    if (!isLoggedIn) {
      setCartCount(0);
      return;
    }

    let active = true;
    const load = () =>
      getCartCount().then((n) => {
        if (active) setCartCount(n);
      });

    load();
    window.addEventListener("cart-updated", load);

    return () => {
      active = false;
      window.removeEventListener("cart-updated", load);
    };
  }, [isLoggedIn, pathname]);

  return (
    <header className="w-full bg-white">
      {/* ===== Top Bar ====== */}
      <div className="hidden border-b border-gray-100 lg:block">
        <div className="mx-auto flex h-10 w-full max-w-7xl items-center justify-between px-4 text-xs text-gray-600">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Truck size={14} className="text-green-600" />
              Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-1.5">
              <Gift size={14} className="text-green-600" />
              New Arrivals Daily
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="tel:+18001234567"
              className="flex items-center gap-1.5 hover:text-green-600"
            >
              <Phone size={13} /> +1 (800) 123-4567
            </a>
            <a
              href="mailto:support@freshcart.com"
              className="flex items-center gap-1.5 hover:text-green-600"
            >
              <Mail size={13} /> support@freshcart.com
            </a>
            <span className="h-4 w-px bg-gray-200" />
            {session ? (
              <>
                <span className="flex items-center gap-1.5">
                  <User size={13} /> Hi, {session.user?.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex cursor-pointer items-center gap-1.5 hover:text-green-600"
                >
                  <LogOut size={13} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="flex cursor-pointer items-center gap-1.5 hover:text-green-600"
                >
                  <User size={13} /> Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex cursor-pointer items-center gap-1.5 hover:text-green-600"
                >
                  <HiMiniUserPlus /> Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ===== Main Navbar ===== */}
      <div className="border-b border-gray-200">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <ShoppingCart className="text-green-600" size={22} />
            <span className="text-xl font-bold text-gray-900">FreshCart</span>
          </Link>

          {/* Search  */}
          <div className="relative hidden w-100 lg:flex me-3">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="h-10 w-full rounded-full border border-gray-200 bg-gray-50 pl-4 pr-12 text-sm outline-none focus:border-green-600"
            />
            <button
              aria-label="Search"
              className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700"
            >
              <Search size={15} />
            </button>
          </div>

          {/* Nav Links  */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-gray-800 lg:flex">
            {links.map((link) =>
              link.hasArrow ? (
                <CategoriesDropdown key={link.label} categories={categories} />
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-6 hover:text-green-600"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* الجزء اليمين */}
          <div className="ml-auto flex items-center gap-4">
            {/* Support */}
            <Link
              href="/contact"
              className="hidden items-center gap-2 md:hidden lg:flex"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Headset size={18} />
              </span>
              <div className="text-[11px] leading-tight text-gray-500">
                Support
                <p className="text-xs font-semibold text-gray-900">24/7 Help</p>
              </div>
            </Link>

            <span className="hidden h-8 w-px bg-gray-200 lg:block" />

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative text-gray-700 hover:text-green-600"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative text-gray-700 hover:text-green-600"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex size-4.5 min-w-4.5 items-center justify-center rounded-full bg-green-600 px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            {session ? (
              <div className="hidden md:block">
                <UserMenu />
              </div>
            ) : (
              <Link
                href="/login"
                className="hidden h-10 cursor-pointer items-center gap-2 rounded-full bg-green-600 px-5 text-sm font-semibold text-white transition hover:bg-green-700 md:flex"
              >
                <User size={16} />
                Sign In
              </Link>
            )}

            <button
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-white lg:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {/* ===== Mobile Drawer ===== */}
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity md:hidden ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        {/* side bar */}
        <aside
          className={`fixed right-0 top-0 z-50 flex h-full w-4/5 max-w-sm flex-col overflow-y-auto bg-white shadow-xl transition-transform duration-300 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* اللوجو + زر الإغلاق */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5"
            >
              <ShoppingCart className="text-green-600" size={24} />
              <span className="text-xl font-bold text-gray-900">FreshCart</span>
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              <X size={18} />
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-6 px-5 py-5">
            {/* البحث */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 pl-4 pr-14 text-sm outline-none focus:border-green-600"
              />
              <button
                aria-label="Search"
                className="absolute right-1.5 top-1.5 flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white"
              >
                <Search size={16} />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-5 border-b border-gray-100 pb-5 text-base text-gray-800">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Wishlist & Cart */}
            <div className="flex flex-col gap-4 border-b border-gray-100 pb-5 text-base text-gray-800">
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-500">
                  <Heart size={18} />
                </span>
                Wishlist
                {wishlistCount > 0 && (
                  <span className="ml-auto rounded-full bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <ShoppingCart size={18} />
                </span>
                Cart
              </Link>
              {session && (
                <>
                  <Link
                    href="/allorders"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                      <Package size={18} />
                    </span>
                    My Orders
                  </Link>
                  <Link
                    href="/profile/addresses"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                      <MapPin size={18} />
                    </span>
                    Addresses
                  </Link>
                  <Link
                    href="/profile/settings"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                      <Settings size={18} />
                    </span>
                    Settings
                  </Link>
                </>
              )}
            </div>

            {/* Sign In / Sign Up */}
            {session ? (
              <div className="space-y-3">
                <p className="text-center text-sm text-gray-600">
                  Signed in as{" "}
                  <span className="font-semibold">{session.user?.name}</span>
                </p>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 text-sm font-semibold text-white hover:bg-green-700"
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex h-11 cursor-pointer items-center justify-center rounded-xl bg-green-600 text-sm font-semibold text-white hover:bg-green-700"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex h-11 items-center justify-center rounded-xl border border-green-600 text-sm font-semibold text-green-600 hover:bg-green-50"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Need Help */}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-auto flex items-center gap-3 rounded-xl bg-gray-50 p-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-600">
                <Headset size={18} />
              </span>
              <div className="text-xs leading-tight text-gray-500">
                Need Help?
                <p className="text-sm font-medium text-green-600">
                  Contact Support
                </p>
              </div>
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
