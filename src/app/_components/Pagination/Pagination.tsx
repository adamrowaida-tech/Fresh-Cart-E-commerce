import Link from "next/link";

type Props = {
  current: number;
  total: number;
  basePath: string;
  searchParams: Record<string, string | undefined>;
};

export default function Pagination({
  current,
  total,
  basePath,
  searchParams,
}: Props) {
  if (total <= 1) return null;

  function hrefFor(page: number) {
    const params = new URLSearchParams();
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value && key !== "page") params.set(key, value);
    });
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  }

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  const base =
    "flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors";

  return (
    <nav
      aria-label="Pagination"
      className="my-8 flex items-center justify-center gap-2 overflow-x-auto"
    >
      {current > 1 ? (
        <Link
          href={hrefFor(current - 1)}
          className={`${base} hover:border-green-600 hover:text-green-600`}
        >
          Prev
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed text-gray-300`}>Prev</span>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={hrefFor(page)}
          aria-current={page === current ? "page" : undefined}
          className={`${base} ${
            page === current
              ? "border-green-600 bg-green-600 text-white"
              : "hover:border-green-600 hover:text-green-600"
          }`}
        >
          {page}
        </Link>
      ))}

      {current < total ? (
        <Link
          href={hrefFor(current + 1)}
          className={`${base} hover:border-green-600 hover:text-green-600`}
        >
          Next
        </Link>
      ) : (
        <span className={`${base} cursor-not-allowed text-gray-300`}>Next</span>
      )}
    </nav>
  );
}