import Link from "next/link";
import { ReactNode } from "react";

const themes = {
  green: "from-green-500 to-green-400",
  purple: "from-violet-600 via-violet-500 to-purple-400",
};

export default function GreenPageHeader({
  crumb,
  parent,
  title,
  subtitle,
  icon,
  theme = "green",
}: {
  crumb: string;
  parent?: { label: string; href: string };
  title: string;
  subtitle: string;
  icon: ReactNode;
  theme?: keyof typeof themes;
}) {
  return (
    <header className={`bg-linear-to-r ${themes[theme]} text-white`}>
      <div className="mx-auto w-[92%] py-8 sm:w-[90%] sm:py-10 xl:max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-sm"
        >
          <Link href="/" className="text-white/80 hover:text-white">
            Home
          </Link>
          <span className="text-white/60">/</span>
          {parent && (
            <>
              <Link href={parent.href} className="text-white/80 hover:text-white">
                {parent.label}
              </Link>
              <span className="text-white/60">/</span>
            </>
          )}
          <span className="font-medium">{crumb}</span>
        </nav>

        <div className="flex items-center gap-4 sm:gap-5">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/25 shadow-lg backdrop-blur-sm sm:size-20">
            {icon}
          </span>
          <div>
            <h1 className="text-3xl font-bold sm:text-5xl">{title}</h1>
            <p className="mt-1 text-base text-white/90 sm:text-lg">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}