"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  filterTags,
  locations,
  priceRanges,
  propertyTypes,
  roomOptions,
} from "@/data/properties";
import {
  buildSearchQuery,
  type PropertySearchFilters,
} from "@/lib/search-properties";

interface SearchCardProps {
  compact?: boolean;
  initialFilters?: PropertySearchFilters;
}

export default function SearchCard({
  compact = false,
  initialFilters,
}: SearchCardProps) {
  const router = useRouter();
  const [location, setLocation] = useState(
    initialFilters?.location ?? "Any Location"
  );
  const [type, setType] = useState(initialFilters?.type ?? "Any Type");
  const [rooms, setRooms] = useState(initialFilters?.rooms ?? "Any Rooms");
  const [price, setPrice] = useState(initialFilters?.price ?? "Any Price");
  const [activeFilters, setActiveFilters] = useState<string[]>(
    initialFilters?.tags ?? []
  );

  const toggleFilter = (tag: string) => {
    setActiveFilters((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();

    const params = buildSearchQuery({
      location,
      type,
      rooms,
      price,
      tags: activeFilters,
    });

    const query = params.toString();
    router.push(query ? `/properties?${query}` : "/properties");
  }

  const fieldClass = `w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm outline-none transition focus:border-gray-400 focus:bg-white ${
    compact ? "py-2.5" : "py-3"
  }`;

  return (
    <form
      onSubmit={handleSearch}
      className={`mx-auto w-full max-w-6xl rounded-3xl bg-white shadow-2xl shadow-black/10 ${
        compact ? "p-4 sm:p-5 md:p-6 lg:p-8" : "p-6 md:p-8 lg:p-10"
      }`}
    >
      <h2
        className={`font-bold text-gray-900 ${
          compact ? "mb-4 text-lg md:text-xl" : "mb-6 text-xl md:text-2xl"
        }`}
      >
        Find the best place
      </h2>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 ${
          compact ? "gap-3 sm:gap-4" : "gap-5"
        }`}
      >
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Location
          </label>
          <div className="relative">
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className={`${fieldClass} appearance-none text-gray-700`}
            >
              {locations.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Type
          </label>
          <div className="relative">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`${fieldClass} appearance-none text-gray-700`}
            >
              {propertyTypes.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Number of rooms
          </label>
          <div className="relative">
            <select
              value={rooms}
              onChange={(e) => setRooms(e.target.value)}
              className={`${fieldClass} appearance-none text-gray-700`}
            >
              {roomOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Price
          </label>
          <div className="relative">
            <select
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={`${fieldClass} appearance-none text-gray-700`}
            >
              {priceRanges.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      <div
        className={`flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between ${
          compact ? "mt-4" : "mt-6"
        }`}
      >
        <div
          className={`flex flex-wrap items-center gap-2 ${
            compact ? "hidden sm:flex" : "flex"
          }`}
        >
          <span className="text-sm font-medium text-gray-700">Filter:</span>
          {filterTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleFilter(tag)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                activeFilters.includes(tag)
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className={`rounded-full bg-gray-900 text-sm font-semibold text-white transition hover:bg-gray-800 lg:shrink-0 ${
            compact ? "px-6 py-3" : "px-8 py-3.5"
          }`}
        >
          Search Properties
        </button>
      </div>
    </form>
  );
}
