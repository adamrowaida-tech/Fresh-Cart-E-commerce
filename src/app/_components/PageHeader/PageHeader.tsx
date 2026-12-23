import Link from "next/link";
import { Fragment, ReactNode } from "react";

type Crumb = { label: string; href?: string };

export default function PageHeader({
  crumbs,
  title,
  subtitle,
  icon,
  action,
}: {
  crumbs: Crumb[];
  title: string;
  subtitle?: ReactNode;
  icon: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="mb-6">
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-2 text-xs text-gray-500"
      >
        {crumbs.map((crumb, i) => (
          <Fragment key={crumb.label}>
            {i > 0 && <span>/</span>}
            {crumb.href ? (
              <Link href={crumb.href} className="hover:text-green-600">
                {crumb.label}
              </Link>
            ) : (
              <span className="font-medium text-gray-900">{crumb.label}</span>
            )}
          </Fragment>
        ))}
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white sm:size-12">
            {icon}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {title}
          </h1>
        </div>
        {action}
      </div>

      {subtitle && <p className="mt-2 text-sm text-gray-500">{subtitle}</p>}
    </header>
  );
}
