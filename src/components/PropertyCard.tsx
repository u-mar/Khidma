import Link from "next/link";
import { Bath, BedDouble, MapPin } from "lucide-react";
import PropertyImage from "@/components/PropertyImage";
import { formatPrice, type Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const isAvailable = property.status === "For Sale" || property.status === "For Rent";

  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md sm:rounded-3xl">
        <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
          <PropertyImage
            src={property.image}
            alt={property.title}
            width={800}
            height={560}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute left-3 top-3 flex flex-wrap gap-2 sm:left-4 sm:top-4">
            {isAvailable && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-700 shadow-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                Available
              </span>
            )}
            <span className="rounded-full bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
              {property.status}
            </span>
          </div>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div>
            <h3 className="text-base font-bold leading-snug text-gray-900 sm:text-lg">
              {property.title}
            </h3>
            <p className="mt-1.5 flex items-start gap-1.5 text-sm text-gray-500">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-2">{property.address}</span>
            </p>
          </div>

          <p className="text-lg font-bold text-gray-900 sm:text-xl">
            {formatPrice(property.price)}
          </p>

          <div className="flex items-center gap-4 border-t border-gray-100 pt-3 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 shrink-0" />
              {property.bedrooms} Beds
            </span>
            <span className="flex items-center gap-1.5">
              <Bath className="h-4 w-4 shrink-0" />
              {property.bathrooms} Baths
            </span>
            <span className="ml-auto rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
              {property.type}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
