"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import {
  addAddress,
  removeAddress,
  updateAddress,
} from "@/actions/account.action";
import { AddressType } from "@/api/services/types/address.type";

const addressSchema = z.object({
  name: z.string().min(2, "Give this address a name (e.g. Home)"),
  city: z.string().min(2, "City is required"),
  details: z.string().min(5, "Please enter the full address"),
  phone: z
    .string()
    .regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number"),
});

type AddressForm = z.infer<typeof addressSchema>;

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-colors focus:border-green-600";

const squareBtn =
  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors disabled:cursor-not-allowed";

function AddressCard({
  address,
  onEdit,
}: {
  address: AddressType;
  onEdit: () => void;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleRemove() {
    if (!window.confirm("Remove this address?")) return;

    startTransition(async () => {
      const res = await removeAddress(address._id);
      if (res.ok) {
        toast.add({ type: "success", description: res.message });
        router.refresh();
      } else {
        toast.add({ type: "error", description: res.message });
      }
    });
  }

  return (
    <article
      className={`flex items-start gap-4 rounded-2xl border bg-white p-4 shadow-sm transition-opacity sm:p-5 ${
        isPending ? "opacity-60" : ""
      }`}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
        <MapPin size={20} fill="currentColor" />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="font-bold text-gray-900">{address.name}</h3>
        <p className="mt-1 text-sm text-gray-600">{address.details}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-gray-600">
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-gray-400" /> {address.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <Building2 size={14} className="text-gray-400" /> {address.city}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          aria-label="Edit address"
          onClick={onEdit}
          disabled={isPending}
          className={`${squareBtn} hover:bg-green-50 hover:text-green-600`}
        >
          <Pencil size={16} />
        </button>
        <button
          type="button"
          aria-label="Remove address"
          onClick={handleRemove}
          disabled={isPending}
          className={`${squareBtn} hover:bg-red-50 hover:text-red-500`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}

function AddressModal({
  address,
  onClose,
}: {
  address?: AddressType;
  onClose: () => void;
}) {
  const router = useRouter();
  const isEdit = !!address;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: address?.name ?? "",
      city: address?.city ?? "",
      details: address?.details ?? "",
      phone: address?.phone ?? "",
    },
    mode: "onTouched",
  });

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function onSubmit(data: AddressForm) {
    const res = address
      ? await updateAddress(address._id, data)
      : await addAddress(data);

    if (res.ok) {
      toast.add({ type: "success", description: res.message });
      router.refresh();
      onClose();
    } else {
      toast.add({ type: "error", description: res.message });
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="address-modal-title"
        className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 id="address-modal-title" className="text-lg font-bold">
            {isEdit ? "Edit Address" : "Add New Address"}
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-gray-500 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-4 p-5"
        >
          <div>
            <label
              htmlFor="addr-name"
              className="mb-1.5 block text-sm font-medium"
            >
              Address Name
            </label>
            <input
              id="addr-name"
              type="text"
              placeholder="e.g. Home, Work"
              aria-invalid={!!errors.name}
              className={inputClass}
              {...register("name")}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="addr-city"
              className="mb-1.5 block text-sm font-medium"
            >
              City
            </label>
            <input
              id="addr-city"
              type="text"
              placeholder="e.g. Cairo"
              aria-invalid={!!errors.city}
              className={inputClass}
              {...register("city")}
            />
            {errors.city && (
              <p className="mt-1 text-xs text-red-500">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="addr-details"
              className="mb-1.5 block text-sm font-medium"
            >
              Street Address
            </label>
            <textarea
              id="addr-details"
              rows={3}
              placeholder="Street, building, floor, apartment..."
              aria-invalid={!!errors.details}
              className="w-full resize-none rounded-lg border border-gray-200 bg-white p-4 text-sm outline-none transition-colors focus:border-green-600"
              {...register("details")}
            />
            {errors.details && (
              <p className="mt-1 text-xs text-red-500">
                {errors.details.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="addr-phone"
              className="mb-1.5 block text-sm font-medium"
            >
              Phone Number
            </label>
            <input
              id="addr-phone"
              type="tel"
              placeholder="01xxxxxxxxx"
              aria-invalid={!!errors.phone}
              className={inputClass}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-11 flex-1 cursor-pointer rounded-lg border font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-11 flex-1 cursor-pointer rounded-lg bg-green-600 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting
                ? "Saving..."
                : isEdit
                  ? "Save Changes"
                  : "Save Address"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddressesManager({
  addresses,
}: {
  addresses: AddressType[];
}) {
  const [modal, setModal] = useState<{ address?: AddressType } | null>(null);

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900">My Addresses</h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModal({})}
          className="flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-5 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700"
        >
          <Plus size={16} /> Add Address
        </button>
      </div>

      <div className="mt-5">
        {addresses.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border bg-white px-6 py-14 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <MapPin size={32} fill="currentColor" />
            </span>
            <h3 className="mt-5 font-bold text-gray-900">No Addresses Yet</h3>
            <p className="mt-2 max-w-xs text-sm text-gray-500">
              Add your first delivery address to make checkout faster and
              easier.
            </p>
            <button
              type="button"
              onClick={() => setModal({})}
              className="mt-6 flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-md shadow-green-600/25 transition-colors hover:bg-green-700"
            >
              <Plus size={16} /> Add Your First Address
            </button>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {addresses.map((address) => (
              <AddressCard
                key={address._id}
                address={address}
                onEdit={() => setModal({ address })}
              />
            ))}
          </div>
        )}
      </div>

      {modal && (
        <AddressModal
          key={modal.address?._id ?? "new"}
          address={modal.address}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
