"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFoundActions() {
  const router = useRouter();

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        href="/"
        className="flex h-12 items-center gap-2 rounded-xl bg-green-600 px-7 font-semibold text-white shadow-lg shadow-green-600/30 transition-colors hover:bg-green-700"
      >
        <Home size={17} fill="currentColor" /> Go to Homepage
      </Link>
      <button
        type="button"
        onClick={() => router.back()}
        className="flex h-12 cursor-pointer items-center gap-2 rounded-xl border bg-white px-7 font-semibold text-gray-800 shadow-sm transition-colors hover:bg-gray-50"
      >
        <ArrowLeft size={17} /> Go Back
      </button>
    </div>
  );
}