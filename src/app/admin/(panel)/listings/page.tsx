import AdminHeader from "@/components/admin/AdminHeader";
import ListingsTable from "@/components/admin/ListingsTable";
import { getAllProperties } from "@/lib/properties-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Listings | Khidma Real Estate Admin",
};

export default async function AdminListingsPage() {
  const properties = await getAllProperties();

  return (
    <>
      <AdminHeader
        title="Listings"
        description="Manage all house listings"
        showAddButton
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <ListingsTable properties={properties} />
      </main>
    </>
  );
}
