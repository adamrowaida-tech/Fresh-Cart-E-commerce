"use client";

import { ReactNode } from "react";
import { signOut, useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { KeyRound, Save, User } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { changePassword, updateProfile } from "@/actions/account.action";

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phone: z.string().refine((v) => v === "" || /^01[0125][0-9]{8}$/.test(v), {
    message: "Enter a valid Egyptian phone number",
  }),
});
type ProfileForm = z.infer<typeof profileSchema>;

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    rePassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((d) => d.password === d.rePassword, {
    message: "Passwords don't match",
    path: ["rePassword"],
  });
type PasswordForm = z.infer<typeof passwordSchema>;

const inputClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-colors focus:border-green-600";

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-gray-800"
    >
      {children}
    </label>
  );
}

function ErrorText({ message }: { message?: string }) {
  return message ? (
    <p className="mt-1 text-xs text-red-500">{message}</p>
  ) : null;
}

function CardTitle({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600">
        {icon}
      </span>
      <div>
        <h2 className="font-bold text-gray-900">{title}</h2>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
  );
}

function SaveButton({ loading, label }: { loading: boolean; label: string }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <Save size={16} />
      {loading ? "Saving..." : label}
    </button>
  );
}

export default function SettingsForms({
  name,
  email,
  role,
}: {
  name: string;
  email: string;
  role?: string;
}) {
  const { update } = useSession();

  /* ---------- Profile ---------- */
  const profile = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name, email, phone: "" },
    mode: "onTouched",
  });

  async function onProfileSubmit(data: ProfileForm) {
    const changed: { name?: string; email?: string; phone?: string } = {};
    if (data.name !== name) changed.name = data.name;
    if (data.email !== email) changed.email = data.email;
    if (data.phone) changed.phone = data.phone;

    if (Object.keys(changed).length === 0) {
      toast.add({ type: "error", description: "No changes to save" });
      return;
    }

    const res = await updateProfile(changed);

    if (res.ok) {
      toast.add({ type: "success", description: res.message });
      await update({ name: data.name, email: data.email });
    } else {
      toast.add({ type: "error", description: res.message });
    }
  }

  /* ---------- Password ---------- */
  const pass = useForm<PasswordForm>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
    mode: "onTouched",
  });

  async function onPasswordSubmit(data: PasswordForm) {
    const res = await changePassword(data);

    if (res.ok) {
      toast.add({
        type: "success",
        description: "Password changed. Please sign in again.",
      });
      await signOut({ callbackUrl: "/login" });
    } else {
      toast.add({ type: "error", description: res.message });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Account Settings</h2>
        <p className="mt-1 text-sm text-gray-500">
          Update your profile information and change your password
        </p>
      </div>

      {/* Profile Information */}
      <section className="overflow-hidden rounded-2xl border bg-white shadow-sm">
        <form
          onSubmit={profile.handleSubmit(onProfileSubmit)}
          noValidate
          className="p-5 sm:p-6"
        >
          <CardTitle
            icon={<User size={20} fill="currentColor" />}
            title="Profile Information"
            subtitle="Update your personal details"
          />

          <div className="space-y-5">
            <div>
              <Label htmlFor="s-name">Full Name</Label>
              <input
                id="s-name"
                type="text"
                autoComplete="name"
                aria-invalid={!!profile.formState.errors.name}
                className={inputClass}
                {...profile.register("name")}
              />
              <ErrorText message={profile.formState.errors.name?.message} />
            </div>

            <div>
              <Label htmlFor="s-email">Email Address</Label>
              <input
                id="s-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                aria-invalid={!!profile.formState.errors.email}
                className={inputClass}
                {...profile.register("email")}
              />
              <ErrorText message={profile.formState.errors.email?.message} />
            </div>

            <div>
              <Label htmlFor="s-phone">Phone Number</Label>
              <input
                id="s-phone"
                type="tel"
                placeholder="01xxxxxxxxx"
                autoComplete="tel"
                aria-invalid={!!profile.formState.errors.phone}
                className={inputClass}
                {...profile.register("phone")}
              />
              <ErrorText message={profile.formState.errors.phone?.message} />
            </div>

            <SaveButton
              loading={profile.formState.isSubmitting}
              label="Save Changes"
            />
          </div>
        </form>

        {/* Account Information */}
        <div className="border-t bg-gray-50 p-5 sm:p-6">
          <h3 className="mb-3 font-bold text-gray-900">Account Information</h3>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div className="rounded-lg bg-white p-3">
              <dt className="text-xs text-gray-500">Email</dt>
              <dd className="mt-0.5 truncate font-medium text-gray-900">
                {email}
              </dd>
            </div>
            <div className="rounded-lg bg-white p-3">
              <dt className="text-xs text-gray-500">Account type</dt>
              <dd className="mt-0.5 font-medium capitalize text-gray-900">
                {role ?? "user"}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Change Password */}
      <section className="rounded-2xl border bg-white p-5 shadow-sm sm:p-6">
        <form onSubmit={pass.handleSubmit(onPasswordSubmit)} noValidate>
          <CardTitle
            icon={<KeyRound size={20} />}
            title="Change Password"
            subtitle="You'll be signed out after changing it"
          />

          <div className="space-y-5">
            <div>
              <Label htmlFor="s-current">Current Password</Label>
              <input
                id="s-current"
                type="password"
                autoComplete="current-password"
                aria-invalid={!!pass.formState.errors.currentPassword}
                className={inputClass}
                {...pass.register("currentPassword")}
              />
              <ErrorText
                message={pass.formState.errors.currentPassword?.message}
              />
            </div>

            <div>
              <Label htmlFor="s-new">New Password</Label>
              <input
                id="s-new"
                type="password"
                autoComplete="new-password"
                aria-invalid={!!pass.formState.errors.password}
                className={inputClass}
                {...pass.register("password")}
              />
              <ErrorText message={pass.formState.errors.password?.message} />
            </div>

            <div>
              <Label htmlFor="s-renew">Confirm New Password</Label>
              <input
                id="s-renew"
                type="password"
                autoComplete="new-password"
                aria-invalid={!!pass.formState.errors.rePassword}
                className={inputClass}
                {...pass.register("rePassword")}
              />
              <ErrorText message={pass.formState.errors.rePassword?.message} />
            </div>

            <SaveButton
              loading={pass.formState.isSubmitting}
              label="Change Password"
            />
          </div>
        </form>
      </section>
    </div>
  );
}
