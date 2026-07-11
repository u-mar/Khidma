import AdminHeader from "@/components/admin/AdminHeader";
import { getAllProperties } from "@/lib/properties-store";
import { Building2, Eye, EyeOff } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard | Khidma Real Estate Admin",
};

export default async function AdminDashboardPage() {
  const properties = await getAllProperties();
  const publicCount = properties.filter((p) => !p.isPrivate).length;
  const privateCount = properties.filter((p) => p.isPrivate).length;

  const stats = [
    { label: "Total Listings", value: properties.length, icon: Building2 },
    { label: "Public Listings", value: publicCount, icon: Eye },
    { label: "Private Listings", value: privateCount, icon: EyeOff },
  ];

  return (
    <>
      <AdminHeader
        title="Dashboard"
        description="Overview of your property listings"
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <Icon className="mb-3 h-5 w-5 text-gray-400" />
              <p className="text-3xl font-bold text-gray-900">{value}</p>
              <p className="mt-1 text-sm text-gray-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-semibold text-gray-900">Quick actions</h2>
          <p className="mt-2 text-sm text-gray-500">
            Go to Listings to manage all properties, or add a new house listing from the top button.
          </p>
        </div>
      </main>
    </>
  );
}
