import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold text-gray-900">Property not found</h1>
      <p className="mt-4 text-gray-500">
        The property you&apos;re looking for doesn&apos;t exist or has been removed.
      </p>
      <Link
        href="/properties"
        className="mt-8 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
      >
        Browse all properties
      </Link>
    </div>
  );
}
