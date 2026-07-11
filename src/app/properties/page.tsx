import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PropertyCard from "@/components/PropertyCard";
import SearchCard from "@/components/SearchCard";
import Footer from "@/components/Footer";
import { getPublicProperties } from "@/lib/properties-store";
import {
  describeActiveFilters,
  filterProperties,
  hasActiveFilters,
  parseSearchParams,
} from "@/lib/search-properties";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Properties | Khidma Real Estate",
  description: "Browse all premier property listings from Khidma Real Estate.",
};

interface PropertiesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function PropertiesPage({
  searchParams,
}: PropertiesPageProps) {
  const params = await searchParams;
  const filters = parseSearchParams(params);
  const allProperties = await getPublicProperties();
  const properties = filterProperties(allProperties, filters);
  const searching = hasActiveFilters(filters);
  const filterSummary = describeActiveFilters(filters);

  return (
    <>
      <PageNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <Link
            href="/"
            className="mb-4 inline-block text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            ← Back to home
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {searching ? "Search Results" : "All Properties"}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:mt-4 sm:text-base lg:text-lg">
            {searching
              ? `Showing ${properties.length} ${properties.length === 1 ? "property" : "properties"}${filterSummary ? ` for ${filterSummary}` : ""}.`
              : "Browse available homes in Nairobi and Mombasa."}
          </p>
          {searching && (
            <Link
              href="/properties"
              className="mt-3 inline-block text-sm font-medium text-gray-900 underline-offset-2 hover:underline"
            >
              Clear all filters
            </Link>
          )}
        </div>

        <div className="mb-10">
          <SearchCard compact initialFilters={filters} />
        </div>

        {properties.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 py-16 text-center">
            <p className="text-gray-500">
              {searching
                ? "No properties match your search. Try changing the filters."
                : "No properties available right now."}
            </p>
            {searching && (
              <Link
                href="/properties"
                className="mt-4 inline-block text-sm font-medium text-gray-900 underline-offset-2 hover:underline"
              >
                View all properties
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
