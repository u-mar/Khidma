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

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">
        <div className="mb-12 max-w-2xl">
          <Link
            href="/"
            className="mb-4 inline-block text-sm font-medium text-gray-500 hover:text-gray-900"
          >
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            All Properties
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-500 lg:text-lg">
            Browse our full collection of premier homes and residences.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
