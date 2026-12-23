"use server";

import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";
import { authOptions } from "@/auth";
import { AddressType } from "@/api/services/types/address.type";

const API = "https://ecommerce.routemisr.com/api/v1";

export type AccountResult = { ok: boolean; message: string };

async function getToken() {
  const session = await getServerSession(authOptions);
  return session?.accessToken;
}

const NOT_LOGGED_IN: AccountResult = {
  ok: false,
  message: "Please sign in first",
};

function errorMessage(data: unknown, fallback: string) {
  const d = data as { message?: string; errors?: { msg?: string } };
  return d?.errors?.msg || d?.message || fallback;
}

/*  العناوين  */

export async function getAddresses(): Promise<AddressType[] | undefined> {
  const token = await getToken();
  if (!token) return undefined;

  try {
    const res = await fetch(`${API}/addresses`, {
      headers: { token },
      cache: "no-store",
    });
    if (!res.ok) return undefined;

    const data = await res.json();
    return Array.isArray(data.data) ? (data.data as AddressType[]) : [];
  } catch {
    return undefined;
  }
}

export async function addAddress(address: {
  name: string;
  details: string;
  phone: string;
  city: string;
}): Promise<AccountResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${API}/addresses`, {
      method: "POST",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify(address),
    });
    const data = await res.json();

    if (!res.ok) {
      return { ok: false, message: errorMessage(data, "Couldn't add address") };
    }

    revalidatePath("/profile/addresses");
    return { ok: true, message: "Address added" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

export async function removeAddress(id: string): Promise<AccountResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${API}/addresses/${id}`, {
      method: "DELETE",
      headers: { token },
    });
    const data = await res.json();

    if (!res.ok) {
      return {
        ok: false,
        message: errorMessage(data, "Couldn't remove address"),
      };
    }

    revalidatePath("/profile/addresses");
    return { ok: true, message: "Address removed" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}
export async function updateAddress(
  id: string,
  address: { name: string; details: string; phone: string; city: string },
): Promise<AccountResult> {
  const added = await addAddress(address);
  if (!added.ok) return added;

  const removed = await removeAddress(id);
  if (!removed.ok) {
    return {
      ok: false,
      message: "Saved the new address, but couldn't remove the old one",
    };
  }

  revalidatePath("/profile/addresses");
  return { ok: true, message: "Address updated" };
}

export async function updateProfile(fields: {
  name?: string;
  email?: string;
  phone?: string;
}): Promise<AccountResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${API}/users/updateMe/`, {
      method: "PUT",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const data = await res.json();

    if (!res.ok || data.message !== "success") {
      return {
        ok: false,
        message: errorMessage(data, "Couldn't update your profile"),
      };
    }

    return { ok: true, message: "Profile updated" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}

export async function changePassword(passwords: {
  currentPassword: string;
  password: string;
  rePassword: string;
}): Promise<AccountResult> {
  const token = await getToken();
  if (!token) return NOT_LOGGED_IN;

  try {
    const res = await fetch(`${API}/users/changeMyPassword`, {
      method: "PUT",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify(passwords),
    });
    const data = await res.json();

    if (!res.ok || data.message !== "success") {
      return {
        ok: false,
        message: errorMessage(data, "Couldn't change your password"),
      };
    }

    return { ok: true, message: "Password changed" };
  } catch {
    return { ok: false, message: "Network error, try again" };
  }
}
