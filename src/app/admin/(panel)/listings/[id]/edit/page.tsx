import { notFound } from "next/navigation";
import AdminHeader from "@/components/admin/AdminHeader";
import PropertyForm from "@/components/admin/PropertyForm";
import { getPropertyById } from "@/lib/properties-store";

export const dynamic = "force-dynamic";

interface EditListingPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditListingPageProps) {
  const { id } = await params;
  const property = await getPropertyById(id);
  return {
    title: property
      ? `Edit ${property.title} | Admin`
      : "Edit Listing | Admin",
  };
}

export default async function AdminEditListingPage({ params }: EditListingPageProps) {
  const { id } = await params;
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  return (
    <>
      <AdminHeader
        title="Edit Listing"
        description={property.title}
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <PropertyForm mode="edit" property={property} />
      </main>
    </>
  );
}
