import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { User } from "lucide-react";
import { authOptions } from "@/auth";
import ProfileSidebar from "../_components/ProfileSidebar/ProfileSidebar";

export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <>
      <header className="bg-linear-to-r from-green-500 to-green-400 text-white">
        <div className="mx-auto w-[92%] py-8 sm:w-[90%] lg:w-[85%] xl:max-w-6xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-2 text-sm"
          >
            <Link href="/" className="text-white/80 hover:text-white">
              Home
            </Link>
            <span className="text-white/60">/</span>
            <span className="font-medium">My Account</span>
          </nav>

          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/25 shadow-lg backdrop-blur-sm sm:size-16">
              <User size={28} fill="currentColor" />
            </span>
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">My Account</h1>
              <p className="mt-1 text-sm text-white/90 sm:text-base">
                Manage your addresses and account settings
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto my-8 grid w-[92%] gap-6 sm:w-[90%] lg:w-[85%] md:grid-cols-[220px_1fr] xl:max-w-6xl">
        <aside className="h-fit md:sticky md:top-4">
          <ProfileSidebar />
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </>
  );
}
