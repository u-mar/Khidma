"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  description?: string;
  showAddButton?: boolean;
}

export default function AdminHeader({
  title,
  description,
  showAddButton = false,
}: AdminHeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white px-8 py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          {description && (
            <p className="mt-1 text-sm text-gray-500">{description}</p>
          )}
        </div>

        {showAddButton && (
          <Link
            href="/admin/listings/new"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            <Plus className="h-4 w-4" />
            Add House Listing
          </Link>
        )}
      </div>
    </header>
  );
}
