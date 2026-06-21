import { revalidatePath } from "next/cache";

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
  return {
    title: String(body.title),
    price: Number(body.price),
    address: String(body.address),
    bedrooms: Number(body.bedrooms),
    bathrooms: Number(body.bathrooms),
    status: body.status as "For Sale" | "For Rent",
    image: String(body.image),
    images: Array.isArray(body.images) && body.images.length
      ? (body.images as string[])
      : [String(body.image)],
    type: body.type as "House" | "Apartment" | "Residential",
    sqft: Number(body.sqft),
    yearBuilt: Number(body.yearBuilt),
    description: String(body.description),
    features: Array.isArray(body.features) ? (body.features as string[]) : [],
    coordinates: {
      lat: Number(body.lat),
      lng: Number(body.lng),
    },
    videoUrl: body.videoUrl ? String(body.videoUrl) : "",
    isPrivate: Boolean(body.isPrivate),
  };
}
