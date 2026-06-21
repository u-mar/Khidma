import Link from "next/link";
import Image from "next/image";
import { Bath, BedDouble } from "lucide-react";
import { formatPrice, type Property } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`} className="group block">
      <article>
        <div className="relative mb-4 overflow-hidden rounded-3xl">
          <Image
            src={property.image}
            alt={property.title}
            width={800}
            height={560}
            className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-gray-900 shadow-sm">
            {property.status}
          </span>
        </div>

        <div className="mb-2 flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" />
            {property.bedrooms} Bedrooms
          </span>
          <span className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" />
            {property.bathrooms} Bathroom
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold text-gray-900 transition group-hover:text-gray-700">
          {property.title}
        </h3>

        <p className="text-sm text-gray-500">
          <span className="font-semibold text-gray-800">
            {formatPrice(property.price)}
          </span>
          <span className="mx-2">·</span>
          {property.address}
        </p>
      </article>
    </Link>
  );
}
