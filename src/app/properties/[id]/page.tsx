import Link from "next/link";
import { Bath, BedDouble, Maximize, Calendar, MapPin, ArrowLeft } from "lucide-react";
import PageNavbar from "@/components/PageNavbar";
import PropertyGallery from "@/components/PropertyGallery";
import PropertyMap from "@/components/PropertyMap";
import PropertyVideo from "@/components/PropertyVideo";
import Footer from "@/components/Footer";
import {
  formatPrice,
  formatSqft,
  type Property,
} from "@/data/properties";
import { getPublicPropertyById } from "@/lib/properties-store";
import { notFound } from "next/navigation";

interface PropertyDetailPageProps {
  params: Promise<{ id: string }>;
}

function PropertyInfo({ property }: { property: Property }) {
  return (
    <div className="space-y-8">
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-4 py-1.5 text-xs font-semibold text-green-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Available
          </span>
          <span className="rounded-full bg-gray-900 px-4 py-1.5 text-xs font-semibold text-white">
            {property.status}
          </span>
          <span className="rounded-full border border-gray-200 px-4 py-1.5 text-xs font-medium text-gray-600">
            {property.type}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
          {property.title}
        </h1>

        <p className="mt-2 flex items-center gap-2 text-gray-500">
          <MapPin className="h-4 w-4 shrink-0" />
          {property.address}
        </p>

        <p className="mt-4 text-3xl font-bold text-gray-900">
          {formatPrice(property.price)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { icon: BedDouble, label: "Bedrooms", value: property.bedrooms },
          { icon: Bath, label: "Bathrooms", value: property.bathrooms },
          { icon: Maximize, label: "Sq Ft", value: formatSqft(property.sqft) },
          { icon: Calendar, label: "Built", value: property.yearBuilt },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-2xl border border-gray-100 bg-gray-50 p-4 text-center"
          >
            <Icon className="mx-auto mb-2 h-5 w-5 text-gray-400" />
            <p className="text-lg font-bold text-gray-900">{value}</p>
            <p className="text-xs text-gray-500">{label}</p>
          </div>
        ))}
      </div>

      <div>
        <h2 className="mb-3 text-xl font-bold text-gray-900">About this property</h2>
        <p className="leading-relaxed text-gray-600">{property.description}</p>
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-gray-900">Features & amenities</h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {property.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl bg-gray-900 p-6 text-white">
        <h3 className="text-lg font-semibold">Interested in this property?</h3>
        <p className="mt-2 text-sm text-white/70">
          Contact our team to schedule a viewing or request more information.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="mailto:info@khidmarealestate.com"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 transition hover:bg-gray-100"
          >
            Contact Agent
          </a>
          <a
            href="tel:+15551234567"
            className="rounded-full border border-white/30 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}

export const dynamic = "force-dynamic";

export default async function PropertyDetailPage({ params }: PropertyDetailPageProps) {
  const { id } = await params;
  const property = await getPublicPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <>
      <PageNavbar />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
        <Link
          href="/properties"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-gray-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to properties
        </Link>

        <PropertyGallery
          images={property.images}
          title={property.title}
          fallbackImage={property.image}
        />

        <PropertyInfo property={property} />

        {property.videoUrl?.trim() ? (
          <PropertyVideo
            videoUrl={property.videoUrl}
            title={property.title}
            poster={property.image}
          />
        ) : null}

        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Location</h2>
          <PropertyMap
            address={property.address}
            lat={property.coordinates.lat}
            lng={property.coordinates.lng}
          />
        </section>
      </main>

      <Footer />
    </>
  );
}

export async function generateMetadata({ params }: PropertyDetailPageProps) {
  const { id } = await params;
  const property = await getPublicPropertyById(id);

  if (!property) {
    return { title: "Property Not Found | Khidma Real Estate" };
  }

  return {
    title: `${property.title} | Khidma Real Estate`,
    description: property.description.slice(0, 160),
  };
}
