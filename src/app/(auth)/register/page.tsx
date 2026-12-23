"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { myRegisterSchema, RegisterType } from "@/schemas/auth.schema";
import { UserRegister } from "@/actions/auth.action";

const fields: {
  name: keyof RegisterType;
  label: string;
  type: string;
  autoComplete: string;
}[] = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  {
    name: "password",
    label: "Password",
    type: "password",
    autoComplete: "new-password",
  },
  {
    name: "rePassword",
    label: "Confirm Password",
    type: "password",
    autoComplete: "new-password",
  },
];

export default function Register() {
  const router = useRouter();

  const form = useForm<RegisterType>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(myRegisterSchema),
    mode: "onTouched",
  });

  const { control, handleSubmit, formState } = form;

  async function mySubmit(data: RegisterType) {
    const res = await UserRegister(data);

    if (res.ok) {
      toast.add({
        type: "success",
        description: "Account created successfully",
      });
      router.push("/login");
    } else {
      toast.add({ type: "error", description: res.message });
    }
  }

  return (
    <main className="mx-auto my-8 w-full max-w-lg p-4">
      <h1 className="mb-6 text-center text-2xl font-bold sm:text-3xl md:text-4xl">
        Register To Our Fresh Cart Website
      </h1>

      <form onSubmit={handleSubmit(mySubmit)} className="space-y-4" noValidate>
        {fields.map((f) => (
          <Controller
            key={f.name}
            name={f.name}
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={f.name}>{f.label}:</FieldLabel>
                <Input
                  {...field}
                  id={f.name}
                  type={f.type}
                  placeholder={f.label}
                  autoComplete={f.autoComplete}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        ))}

        <button
          type="submit"
          disabled={formState.isSubmitting}
          className="w-full cursor-pointer rounded-md bg-green-600 py-2.5 text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {formState.isSubmitting ? "Creating..." : "Register"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-green-600 hover:underline"
        >
          Sign in
        </Link>
      </p>
    </main>
  );
}
