"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "@/components/ui/toast";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);

    toast.add({
      type: "success",
      description: "You're subscribed. Thanks for joining!",
    });
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!error}
            className="h-14 w-full rounded-xl border border-gray-200 bg-white px-5 text-base outline-none transition-colors placeholder:text-gray-400 focus:border-green-600"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex h-14 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-600 px-8 font-semibold text-white shadow-lg shadow-green-600/30 transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Subscribing..." : "Subscribe"}
          {!loading && <ArrowRight size={18} />}
        </button>
      </div>

      {error ? (
        <p className="mt-2 text-xs text-red-500">{error}</p>
      ) : (
        <p className="mt-3 text-xs text-gray-400">
          ✨ Unsubscribe anytime. No spam, ever.
        </p>
      )}
    </form>
  );
}