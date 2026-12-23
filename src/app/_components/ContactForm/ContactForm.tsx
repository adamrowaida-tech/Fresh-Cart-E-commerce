"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Headset, Send } from "lucide-react";
import { toast } from "@/components/ui/toast";

const subjects = [
  "Order inquiry",
  "Shipping & delivery",
  "Returns & refunds",
  "Product question",
  "Other",
];

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactType = z.infer<typeof contactSchema>;

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-green-600";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactType>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onTouched",
  });

  async function onSubmit() {
    // مفيش API للرسائل، فبنحاكي الإرسال بس
    await new Promise((resolve) => setTimeout(resolve, 600));
    toast.add({
      type: "success",
      description: "Thanks! Your message has been sent.",
    });
    reset();
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
          <Headset size={20} />
        </span>
        <div>
          <h2 className="font-bold text-gray-900">Send us a Message</h2>
          <p className="text-sm text-gray-500">
            Fill out the form and we&apos;ll get back to you
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">
              Full Name
            </label>
            <input
              id="c-name"
              type="text"
              placeholder="John Doe"
              autoComplete="name"
              aria-invalid={!!errors.name}
              className={inputClass}
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              placeholder="john@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              className={inputClass}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium">
            Subject
          </label>
          <select
            id="c-subject"
            aria-invalid={!!errors.subject}
            className={inputClass}
            {...register("subject")}
          >
            <option value="" disabled>
              Select a subject
            </option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.subject && (
            <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">
            Message
          </label>
          <textarea
            id="c-message"
            rows={5}
            placeholder="How can we help you?"
            aria-invalid={!!errors.message}
            className="w-full resize-none rounded-lg border border-gray-200 bg-white p-4 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-green-600"
            {...register("message")}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-green-600 px-6 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={15} />
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}