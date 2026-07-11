import { revalidatePath } from "next/cache";
import { normalizeImageUrl, normalizeImageUrls } from "@/lib/media-url";

export function revalidatePropertyPaths(id?: string) {
  revalidatePath("/");
  revalidatePath("/properties");
  revalidatePath("/admin");
  revalidatePath("/admin/listings");
  if (id) {
    revalidatePath(`/properties/${id}`);
    revalidatePath(`/admin/listings/${id}/edit`);
  }
}

export function buildPropertyFromBody(body: Record<string, unknown>) {
  const image = normalizeImageUrl(String(body.image));
  const images = Array.isArray(body.images) && body.images.length
    ? normalizeImageUrls(body.images as string[])
    : [image];

  const hasVideo = Boolean(body.hasVideo);
  const videoUrl = hasVideo && body.videoUrl ? String(body.videoUrl).trim() : "";

  return {
    title: String(body.title),
    price: Number(body.price),
    address: String(body.address),
    bedrooms: Number(body.bedrooms),
    bathrooms: Number(body.bathrooms),
    status: body.status as "For Sale" | "For Rent",
    image,
    images,
    type: body.type as "House" | "Apartment" | "Residential",
    sqft: Number(body.sqft),
    yearBuilt: Number(body.yearBuilt),
    description: String(body.description),
    features: Array.isArray(body.features) ? (body.features as string[]) : [],
    coordinates: {
      lat: Number(body.lat),
      lng: Number(body.lng),
    },
    videoUrl,
    isPrivate: Boolean(body.isPrivate),
  };
}
