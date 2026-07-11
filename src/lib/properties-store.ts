import type { Property as PrismaProperty } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { Property } from "@/data/properties";
import { normalizeImageUrl, normalizeImageUrls } from "@/lib/media-url";

function toProperty(record: PrismaProperty): Property {
  const image = normalizeImageUrl(record.image);
  const images = normalizeImageUrls(
    record.images.length ? record.images : [record.image]
  );

  return {
    id: record.id,
    title: record.title,
    price: record.price,
    address: record.address,
    bedrooms: record.bedrooms,
    bathrooms: record.bathrooms,
    status: record.status as Property["status"],
    image,
    images: images.length ? images : [image],
    type: record.type as Property["type"],
    sqft: record.sqft,
    yearBuilt: record.yearBuilt,
    description: record.description,
    features: record.features,
    coordinates: { lat: record.lat, lng: record.lng },
    videoUrl: record.videoUrl ?? "",
    isPrivate: record.isPrivate,
  };
}

export type PropertyInput = Omit<Property, "id">;

function toCreateData(input: PropertyInput) {
  return {
    title: input.title,
    price: input.price,
    address: input.address,
    bedrooms: input.bedrooms,
    bathrooms: input.bathrooms,
    status: input.status,
    image: input.image,
    images: input.images?.length ? input.images : [input.image],
    type: input.type,
    sqft: input.sqft,
    yearBuilt: input.yearBuilt,
    description: input.description,
    features: input.features ?? [],
    lat: input.coordinates.lat,
    lng: input.coordinates.lng,
    videoUrl: input.videoUrl ?? "",
    isPrivate: input.isPrivate ?? false,
  };
}

export async function getAllProperties(): Promise<Property[]> {
  const records = await prisma.property.findMany({
    orderBy: { createdAt: "desc" },
  });
  return records.map(toProperty);
}

export async function getPublicProperties(): Promise<Property[]> {
  const records = await prisma.property.findMany({
    where: { isPrivate: false },
    orderBy: { createdAt: "desc" },
  });
  return records.map(toProperty);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  const record = await prisma.property.findUnique({ where: { id } });
  return record ? toProperty(record) : undefined;
}

export async function getPublicPropertyById(id: string): Promise<Property | undefined> {
  const record = await prisma.property.findFirst({
    where: { id, isPrivate: false },
  });
  return record ? toProperty(record) : undefined;
}

export async function addProperty(input: PropertyInput): Promise<Property> {
  const record = await prisma.property.create({
    data: toCreateData(input),
  });
  return toProperty(record);
}

export async function updateProperty(
  id: string,
  input: PropertyInput
): Promise<Property | null> {
  try {
    const record = await prisma.property.update({
      where: { id },
      data: toCreateData(input),
    });
    return toProperty(record);
  } catch {
    return null;
  }
}

export async function togglePropertyPrivate(id: string): Promise<Property | null> {
  const existing = await prisma.property.findUnique({ where: { id } });
  if (!existing) return null;

  const record = await prisma.property.update({
    where: { id },
    data: { isPrivate: !existing.isPrivate },
  });
  return toProperty(record);
}

export async function deleteProperty(id: string): Promise<boolean> {
  try {
    await prisma.property.delete({ where: { id } });
    return true;
  } catch {
    return false;
  }
}
