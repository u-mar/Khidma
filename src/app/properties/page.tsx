import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PropertyCard from "@/components/PropertyCard";
import Footer from "@/components/Footer";
import { getPublicProperties } from "@/lib/properties-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "All Properties | Khidma Real Estate",
  description: "Browse all premier property listings from Khidma Real Estate.",
};

export default async function PropertiesPage() {
  const properties = await getPublicProperties();

  return (
    <>
      <PageNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div className="mb-8 max-w-2xl sm:mb-12">
          <Link
            href="/"
            className="mb-4 inline-block text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            ← Back to home
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            All Properties
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-gray-500 sm:mt-4 sm:text-base lg:text-lg">
            Browse available homes in Nairobi and Mombasa.
          </p>
        </div>

        {properties.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-200 py-16 text-center">
            <p className="text-gray-500">No properties available right now.</p>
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
