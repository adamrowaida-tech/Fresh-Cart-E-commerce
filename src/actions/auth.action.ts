"use server";

import { RegisterType } from "@/schemas/auth.schema";

export async function UserRegister(data: RegisterType) {
  try {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/auth/signup",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );

    const response = await res.json();

    return {
      ok: res.ok,
      message: response.message as string,
    };
  } catch {
    return {
      ok: false,
      message: "Network error, try again",
    };
  }
}