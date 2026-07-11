import type { Property } from "@/data/properties";

export interface PropertySearchFilters {
  location?: string;
  type?: string;
  rooms?: string;
  price?: string;
  tags?: string[];
}

export function parseSearchParams(
  searchParams: Record<string, string | string[] | undefined>
): PropertySearchFilters {
  const tagsParam = searchParams.tags;

  return {
    location:
      typeof searchParams.location === "string"
        ? searchParams.location
        : undefined,
    type:
      typeof searchParams.type === "string" ? searchParams.type : undefined,
    rooms:
      typeof searchParams.rooms === "string" ? searchParams.rooms : undefined,
    price:
      typeof searchParams.price === "string" ? searchParams.price : undefined,
    tags:
      typeof tagsParam === "string"
        ? tagsParam.split(",").map((tag) => tag.trim()).filter(Boolean)
        : undefined,
  };
}

export function hasActiveFilters(filters: PropertySearchFilters): boolean {
  return Boolean(
    (filters.location && filters.location !== "Any Location") ||
      (filters.type && filters.type !== "Any Type") ||
      (filters.rooms && filters.rooms !== "Any Rooms") ||
      (filters.price && filters.price !== "Any Price") ||
      (filters.tags && filters.tags.length > 0)
  );
}

export function matchesPriceRange(price: number, range: string): boolean {
  switch (range) {
    case "Under $90,000":
      return price < 90000;
    case "$90,000 - $160,000":
      return price >= 90000 && price <= 160000;
    case "$160,000 - $250,000":
      return price >= 160000 && price <= 250000;
    case "$250,000+":
      return price >= 250000;
    default:
      return true;
  }
}

export function matchesRooms(bedrooms: number, rooms: string): boolean {
  if (!rooms || rooms === "Any Rooms") return true;
  if (rooms === "5+ Bedrooms") return bedrooms >= 5;

  const match = rooms.match(/^(\d+)/);
  if (!match) return true;

  return bedrooms >= Number(match[1]);
}

function matchesTag(property: Property, tag: string): boolean {
  switch (tag) {
    case "Nairobi":
      return property.address.toLowerCase().includes("nairobi");
    case "Mombasa":
      return property.address.toLowerCase().includes("mombasa");
    case "House":
      return property.type === "House";
    case "Apartment":
      return property.type === "Apartment";
    default:
      return true;
  }
}

export function filterProperties(
  properties: Property[],
  filters: PropertySearchFilters
): Property[] {
  return properties.filter((property) => {
    if (filters.location && filters.location !== "Any Location") {
      const city = filters.location.replace(", Kenya", "").trim().toLowerCase();
      if (!property.address.toLowerCase().includes(city)) return false;
    }

    if (filters.type && filters.type !== "Any Type") {
      if (property.type !== filters.type) return false;
    }

    if (filters.rooms && !matchesRooms(property.bedrooms, filters.rooms)) {
      return false;
    }

    if (filters.price && filters.price !== "Any Price") {
      if (!matchesPriceRange(property.price, filters.price)) return false;
    }

    if (filters.tags?.length) {
      for (const tag of filters.tags) {
        if (!matchesTag(property, tag)) return false;
      }
    }

    return true;
  });
}

export function buildSearchQuery(
  filters: PropertySearchFilters
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.location && filters.location !== "Any Location") {
    params.set("location", filters.location);
  }
  if (filters.type && filters.type !== "Any Type") {
    params.set("type", filters.type);
  }
  if (filters.rooms && filters.rooms !== "Any Rooms") {
    params.set("rooms", filters.rooms);
  }
  if (filters.price && filters.price !== "Any Price") {
    params.set("price", filters.price);
  }
  if (filters.tags?.length) {
    params.set("tags", filters.tags.join(","));
  }

  return params;
}

export function describeActiveFilters(filters: PropertySearchFilters): string {
  const parts: string[] = [];

  if (filters.location && filters.location !== "Any Location") {
    parts.push(filters.location.replace(", Kenya", ""));
  }
  if (filters.type && filters.type !== "Any Type") {
    parts.push(filters.type);
  }
  if (filters.rooms && filters.rooms !== "Any Rooms") {
    parts.push(filters.rooms.toLowerCase());
  }
  if (filters.price && filters.price !== "Any Price") {
    parts.push(filters.price);
  }
  if (filters.tags?.length) {
    parts.push(...filters.tags);
  }

  return parts.join(" · ");
}
