import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { getPublicProperties } from "@/lib/properties-store";

export const dynamic = "force-dynamic";

export default async function PropertyListings() {
  const properties = await getPublicProperties();
  const featuredProperties = properties.slice(0, 3);

  return (
    <section id="properties" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Explore our premier houses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-500 lg:text-lg">
              Each listing offers unique features, exceptional quality, and
              prime locations, ensuring an exclusive living experience.
            </p>
          </div>

          <Link
            href="/properties"
            className="inline-flex items-center gap-2 self-start rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 lg:self-auto"
          >
            See All Properties
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
