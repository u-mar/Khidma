export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  bedrooms: number;
  bathrooms: number;
  status: "For Sale" | "For Rent";
  image: string;
  images: string[];
  type: "House" | "Apartment" | "Residential";
  sqft: number;
  yearBuilt: number;
  description: string;
  features: string[];
  coordinates: { lat: number; lng: number };
  videoUrl: string;
  isPrivate: boolean;
}

export const priceRanges = [
  "Any Price",
  "Under $200,000",
  "$200,000 - $400,000",
  "$400,000 - $600,000",
  "$600,000+",
];

export const locations = [
  "Any Location",
  "New York, NY",
  "Denver, CO",
  "Austin, TX",
  "Miami, FL",
  "Chicago, IL",
  "Los Angeles, CA",
  "Nairobi, Kenya",
];

export const roomOptions = [
  "Any Rooms",
  "1 Bedroom",
  "2 Bedrooms",
  "3 Bedrooms",
  "4 Bedrooms",
  "5+ Bedrooms",
];

export const filterTags = ["City", "House", "Residential", "Apartment"];

export const propertyTypes = [
  "Any Type",
  "House",
  "Apartment",
  "Residential",
];

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatSqft(sqft: number): string {
  return new Intl.NumberFormat("en-US").format(sqft);
}
