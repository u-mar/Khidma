import AdminHeader from "@/components/admin/AdminHeader";
import PropertyForm from "@/components/admin/PropertyForm";

export const metadata = {
  title: "Add Listing | Khidma Real Estate Admin",
};

export default function AdminNewListingPage() {
  return (
    <>
      <AdminHeader
        title="Add House Listing"
        description="Create a new property listing"
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <PropertyForm mode="create" />
      </main>
    </>
  );
}
