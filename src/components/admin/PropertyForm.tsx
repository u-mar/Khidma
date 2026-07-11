"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Property } from "@/data/properties";

const LocationMapPicker = dynamic(
  () => import("@/components/admin/LocationMapPicker"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-500">
        Loading map...
      </div>
    ),
  }
);

type FormState = {
  title: string;
  price: string;
  address: string;
  bedrooms: string;
  bathrooms: string;
  status: Property["status"];
  type: Property["type"];
  sqft: string;
  yearBuilt: string;
  description: string;
  features: string;
  image: string;
  images: string;
  lat: string;
  lng: string;
  videoUrl: string;
  hasVideo: boolean;
  isPrivate: boolean;
};

const emptyForm: FormState = {
  title: "",
  price: "",
  address: "",
  bedrooms: "",
  bathrooms: "",
  status: "For Sale",
  type: "House",
  sqft: "",
  yearBuilt: "",
  description: "",
  features: "",
  image: "",
  images: "",
  lat: "-1.2921",
  lng: "36.8219",
  videoUrl: "",
  hasVideo: false,
  isPrivate: false,
};

function propertyToForm(property: Property): FormState {
  return {
    title: property.title,
    price: String(property.price),
    address: property.address,
    bedrooms: String(property.bedrooms),
    bathrooms: String(property.bathrooms),
    status: property.status,
    type: property.type,
    sqft: String(property.sqft),
    yearBuilt: String(property.yearBuilt),
    description: property.description,
    features: property.features.join(", "),
    image: property.image,
    images: property.images.join("\n"),
    lat: String(property.coordinates.lat),
    lng: String(property.coordinates.lng),
    videoUrl: property.videoUrl,
    hasVideo: Boolean(property.videoUrl?.trim()),
    isPrivate: property.isPrivate,
  };
}

interface PropertyFormProps {
  mode: "create" | "edit";
  property?: Property;
}

export default function PropertyForm({ mode, property }: PropertyFormProps) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(
    property ? propertyToForm(property) : emptyForm
  );
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function updateField<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!form.lat.trim() || !form.lng.trim()) {
      setLoading(false);
      setMessage("Please pick a location on the map.");
      return;
    }

    if (form.hasVideo && !form.videoUrl.trim()) {
      setLoading(false);
      setMessage("Please add a video URL or turn off the video option.");
      return;
    }

    const images = form.images
      ? form.images.split("\n").map((s) => s.trim()).filter(Boolean)
      : [form.image];

    const payload = {
      title: form.title,
      price: form.price,
      address: form.address,
      bedrooms: form.bedrooms,
      bathrooms: form.bathrooms,
      status: form.status,
      type: form.type,
      sqft: form.sqft,
      yearBuilt: form.yearBuilt,
      description: form.description,
      features: form.features.split(",").map((s) => s.trim()).filter(Boolean),
      image: form.image,
      images,
      lat: form.lat,
      lng: form.lng,
      hasVideo: form.hasVideo,
      videoUrl: form.hasVideo ? form.videoUrl.trim() : "",
      isPrivate: form.isPrivate,
    };

    const url = mode === "edit" ? `/api/properties/${property!.id}` : "/api/properties";
    const method = mode === "edit" ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (res.ok) {
      router.push("/admin/listings");
      router.refresh();
    } else {
      setMessage(`Failed to ${mode === "edit" ? "update" : "add"} property.`);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:border-gray-400 focus:bg-white";

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Title *</label>
          <input required className={inputClass} value={form.title} onChange={(e) => updateField("title", e.target.value)} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Price (USD) *</label>
          <input required type="number" className={inputClass} value={form.price} onChange={(e) => updateField("price", e.target.value)} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Status *</label>
          <select required className={inputClass} value={form.status} onChange={(e) => updateField("status", e.target.value as Property["status"])}>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Address *</label>
          <input required className={inputClass} value={form.address} onChange={(e) => updateField("address", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            Property location *
          </label>
          <LocationMapPicker
            lat={parseFloat(form.lat) || -1.2921}
            lng={parseFloat(form.lng) || 36.8219}
            address={form.address}
            onChange={(lat, lng) => {
              updateField("lat", lat.toFixed(6));
              updateField("lng", lng.toFixed(6));
            }}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Bedrooms *</label>
          <input required type="number" className={inputClass} value={form.bedrooms} onChange={(e) => updateField("bedrooms", e.target.value)} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Bathrooms *</label>
          <input required type="number" className={inputClass} value={form.bathrooms} onChange={(e) => updateField("bathrooms", e.target.value)} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Type *</label>
          <select required className={inputClass} value={form.type} onChange={(e) => updateField("type", e.target.value as Property["type"])}>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Residential">Residential</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Sq Ft *</label>
          <input required type="number" className={inputClass} value={form.sqft} onChange={(e) => updateField("sqft", e.target.value)} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Year Built *</label>
          <input required type="number" className={inputClass} value={form.yearBuilt} onChange={(e) => updateField("yearBuilt", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Main Image URL *</label>
          <input required className={inputClass} value={form.image} onChange={(e) => updateField("image", e.target.value)} placeholder="https://i.imgur.com/your-image.jpg" />
          <p className="mt-1 text-xs text-gray-500">
            Imgur album link? Paste the full URL including{" "}
            <code className="rounded bg-gray-100 px-1">#imageId</code> at the end, e.g.{" "}
            <code className="rounded bg-gray-100 px-1">imgur.com/gallery/name#ptW1uSo</code>.
            Or right-click the photo on Imgur → Copy image address.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Gallery URLs (one per line)</label>
          <textarea rows={3} className={inputClass} value={form.images} onChange={(e) => updateField("images", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <input
              type="checkbox"
              checked={form.hasVideo}
              onChange={(e) => {
                const enabled = e.target.checked;
                setForm((prev) => ({
                  ...prev,
                  hasVideo: enabled,
                  videoUrl: enabled ? prev.videoUrl : "",
                }));
              }}
              className="h-4 w-4 rounded border-gray-300"
            />
            <span className="text-sm text-gray-700">
              Include property video tour
            </span>
          </label>
        </div>

        {form.hasVideo && (
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-gray-700">Video URL *</label>
            <input
              required
              className={inputClass}
              value={form.videoUrl}
              onChange={(e) => updateField("videoUrl", e.target.value)}
              placeholder="https://videos.pexels.com/video-files/..."
            />
            <p className="mt-1 text-xs text-gray-500">
              Paste a direct video link (MP4). The video section only shows when this is enabled.
            </p>
          </div>
        )}

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Description *</label>
          <textarea required rows={4} className={inputClass} value={form.description} onChange={(e) => updateField("description", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-gray-700">Features (comma separated)</label>
          <input className={inputClass} value={form.features} onChange={(e) => updateField("features", e.target.value)} />
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
            <input
              type="checkbox"
              checked={form.isPrivate}
              onChange={(e) => updateField("isPrivate", e.target.checked)}
              className="h-4 w-4 rounded border-gray-300"
            />
            <span className="text-sm text-gray-700">
              Make this listing private (hidden from public site)
            </span>
          </label>
        </div>
      </div>

      {message && <p className="text-sm text-red-600">{message}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-gray-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:opacity-60"
        >
          {loading ? "Saving..." : mode === "edit" ? "Save Changes" : "Add Property"}
        </button>
        <Link
          href="/admin/listings"
          className="rounded-full border border-gray-200 px-8 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
