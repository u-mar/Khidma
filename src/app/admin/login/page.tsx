import Link from "next/link";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata = {
  title: "Admin Login | Khidma Real Estate",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="text-xl font-semibold text-gray-900">
            Khidma Real Estate
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-500">Sign in to manage property listings</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <AdminLoginForm />
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          Default password: <code className="rounded bg-gray-100 px-1.5 py-0.5">khidma2024</code>
        </p>
      </div>
    </div>
  );
}
