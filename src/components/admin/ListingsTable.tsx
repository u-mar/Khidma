"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Pencil, Trash2 } from "lucide-react";
import { formatPrice, type Property } from "@/data/properties";

interface ListingsTableProps {
  properties: Property[];
}

export default function ListingsTable({ properties }: ListingsTableProps) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("Delete this property listing permanently?")) return;
    setBusyId(id);
    await fetch(`/api/properties/${id}`, { method: "DELETE" });
    setBusyId(null);
    router.refresh();
  }

  async function handleTogglePrivate(id: string) {
    setBusyId(id);
    await fetch(`/api/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "togglePrivate" }),
    });
    setBusyId(null);
    router.refresh();
  }

  if (properties.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
        <p className="text-gray-500">No listings yet.</p>
        <Link
          href="/admin/listings/new"
          className="mt-4 inline-block text-sm font-medium text-gray-900 underline"
        >
          Add your first house listing
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* Mobile cards */}
      <div className="space-y-4 lg:hidden">
        {properties.map((property) => (
          <div
            key={property.id}
            className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
          >
            <div className="flex gap-3">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-gray-900">{property.title}</p>
                <p className="truncate text-xs text-gray-500">{property.address}</p>
                <p className="mt-1 text-sm font-medium text-gray-900">
                  {formatPrice(property.price)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                {property.status}
              </span>
              {property.isPrivate ? (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Private
                </span>
              ) : (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                  Public
                </span>
              )}
            </div>

            <div className="mt-4 flex gap-2">
              <Link
                href={`/admin/listings/${property.id}/edit`}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-2 text-sm font-medium text-gray-700"
              >
                <Pencil className="h-4 w-4" />
                Edit
              </Link>
              <button
                type="button"
                onClick={() => handleTogglePrivate(property.id)}
                disabled={busyId === property.id}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-2 text-sm font-medium text-gray-700 disabled:opacity-50"
              >
                {property.isPrivate ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                {property.isPrivate ? "Public" : "Private"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(property.id)}
                disabled={busyId === property.id}
                className="flex items-center justify-center rounded-xl border border-red-200 px-3 py-2 text-red-500 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-gray-200 bg-white lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-6 py-4 font-medium">Property</th>
                <th className="px-6 py-4 font-medium">Price</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Visibility</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {properties.map((property) => (
                <tr key={property.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                        <Image
                          src={property.image}
                          alt={property.title}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-gray-900">{property.title}</p>
                        <p className="truncate text-xs text-gray-500">{property.address}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {formatPrice(property.price)}
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                      {property.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {property.isPrivate ? (
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                        Private
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                        Public
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/listings/${property.id}/edit`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleTogglePrivate(property.id)}
                        disabled={busyId === property.id}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-600 transition hover:bg-gray-100 disabled:opacity-50"
                        title={property.isPrivate ? "Make public" : "Make private"}
                      >
                        {property.isPrivate ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(property.id)}
                        disabled={busyId === property.id}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
