"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { toast } from "@/components/ui/toast";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import {
  Clock,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Star,
  Truck,
  Users,
} from "lucide-react";
import img2 from "../../../assets/images/freshcart.jpg";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

const inputWrap = "relative";
const inputClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition-colors focus:border-green-600";
const socialBtn =
  "flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
    mode: "onTouched",
  });

  async function onSubmit(data: LoginForm) {
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.ok) {
      toast.add({ type: "success", description: "Welcome back!" });
      router.push("/");
      router.refresh();
    } else {
      toast.add({
        type: "error",
        description: res?.error || "Invalid email or password",
      });
    }
  }

  return (
    <main className="mx-auto my-8 grid w-[92%] max-w-6xl items-center gap-10 lg:my-12 lg:grid-cols-2">
      <section className="hidden flex-col items-center text-center lg:flex">
        <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-md">
          <img
            src={img2.src}
            alt="Shopping cart full of fresh groceries"
            className="w-full object-contain"
          />
        </div>

        <h2 className="mt-6 max-w-md text-3xl font-bold text-gray-900">
          FreshCart - Your One-Stop Shop for Fresh Products
        </h2>
        <p className="mt-3 max-w-md text-gray-600">
          Join thousands of happy customers who trust FreshCart for their daily
          grocery needs
        </p>

        <ul className="mt-5 flex flex-wrap justify-center gap-6 text-sm text-gray-600">
          <li className="flex items-center gap-2">
            <Truck size={16} className="text-green-600" /> Free Delivery
          </li>
          <li className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-green-600" /> Secure Payment
          </li>
          <li className="flex items-center gap-2">
            <Clock size={16} className="text-green-600" /> 24/7 Support
          </li>
        </ul>
      </section>

      <section className="w-full rounded-2xl bg-white p-6 shadow-md sm:p-8">
        <div className="text-center">
          <p className="text-3xl font-bold">
            <span className="text-green-600">Fresh</span>
            <span className="text-gray-900">Cart</span>
          </p>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Welcome Back!
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        {/* Social */}
        <div className="mt-6 space-y-3">
          <button type="button" className={socialBtn}>
            <FcGoogle size={20} /> Continue with Google
          </button>
          <button type="button" className={socialBtn}>
            <FaFacebook size={20} className="text-[#1877F2]" /> Continue with
            Facebook
          </button>
        </div>

        {/* Divider */}
        <div className="my-6 flex items-center gap-3 text-xs text-gray-500">
          <span className="h-px flex-1 bg-gray-200" />
          OR CONTINUE WITH EMAIL
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          {/* Email */}
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              Email Address
            </label>
            <div className={inputWrap}>
              <Mail
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                aria-invalid={!!errors.email}
                className={inputClass}
                {...register("email")}
              />
            </div>
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-green-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
            <div className={inputWrap}>
              <Lock
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                aria-invalid={!!errors.password}
                className={`${inputClass} pr-12`}
                {...register("password")}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember */}
          <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              className="size-4 accent-green-600"
              {...register("remember")}
            />
            Keep me signed in
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="h-12 w-full cursor-pointer rounded-lg bg-green-600 font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 border-t pt-6 text-center text-sm text-gray-700">
          New to FreshCart?{" "}
          <Link
            href="/register"
            className="font-medium text-green-600 hover:underline"
          >
            Create an account
          </Link>
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-gray-500">
          <li className="flex items-center gap-1.5">
            <Lock size={12} /> SSL Secured
          </li>
          <li className="flex items-center gap-1.5">
            <Users size={12} /> 50K+ Users
          </li>
          <li className="flex items-center gap-1.5">
            <Star size={12} /> 4.9 Rating
          </li>
        </ul>
      </section>
    </main>
  );
}
