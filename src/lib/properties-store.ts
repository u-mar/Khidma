import fs from "fs/promises";
import path from "path";
import type { Property } from "@/data/properties";

const DATA_FILE = path.join(process.cwd(), "data", "properties.json");

type StoredProperty = Omit<Property, "isPrivate"> & { isPrivate?: boolean };

function normalizeProperty(property: StoredProperty): Property {
  return {
    ...property,
    isPrivate: property.isPrivate ?? false,
    videoUrl: property.videoUrl ?? "",
    images: property.images?.length ? property.images : property.image ? [property.image] : [],
  };
}

const SEED_PROPERTIES: Property[] = [
  {
    id: "1",
    title: "The Pinnacle at Highland Park",
    price: 356798,
    address: "123 Maple Street, New York, NY",
    bedrooms: 5,
    bathrooms: 2,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67df0?w=1200&q=80",
    ],
    type: "House",
    sqft: 3200,
    yearBuilt: 2019,
    description: "An architectural masterpiece nestled in the heart of Highland Park.",
    features: ["Smart Home System", "Gourmet Kitchen", "Hardwood Floors"],
    coordinates: { lat: 40.7128, lng: -74.006 },
    videoUrl: "https://videos.pexels.com/video-files/8920085/8920085-uhd_2560_1440_25fps.mp4",
    isPrivate: false,
  },
  {
    id: "2",
    title: "Serenity Hills Estate",
    price: 249089,
    address: "789 Forest Lane, Denver, CO",
    bedrooms: 5,
    bathrooms: 2,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80"],
    type: "House",
    sqft: 2800,
    yearBuilt: 2017,
    description: "Escape to tranquility at Serenity Hills Estate.",
    features: ["Wrap-Around Porch", "Fireplace", "Chef's Kitchen"],
    coordinates: { lat: 39.7392, lng: -104.9903 },
    videoUrl: "https://videos.pexels.com/video-files/7574542/7574542-hd_1920_1080_25fps.mp4",
    isPrivate: false,
  },
  {
    id: "3",
    title: "Modern Haven Residence",
    price: 456745,
    address: "123 Serenity Drive, Austin, TX",
    bedrooms: 5,
    bathrooms: 2,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"],
    type: "Residential",
    sqft: 4100,
    yearBuilt: 2021,
    description: "A bold statement in contemporary design.",
    features: ["Infinity Pool", "Home Theater", "Wine Cellar"],
    coordinates: { lat: 30.2672, lng: -97.7431 },
    videoUrl: "https://videos.pexels.com/video-files/3182913/3182913-uhd_2560_1440_24fps.mp4",
    isPrivate: false,
  },
  {
    id: "4",
    title: "Lakeside Villa",
    price: 875000,
    address: "45 Lakeview Blvd, Miami, FL",
    bedrooms: 4,
    bathrooms: 3,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80"],
    type: "House",
    sqft: 3800,
    yearBuilt: 2020,
    description: "Wake up to breathtaking lake views every morning.",
    features: ["Lakefront Access", "Private Dock", "Panoramic Views"],
    coordinates: { lat: 25.7617, lng: -80.1918 },
    videoUrl: "https://videos.pexels.com/video-files/3254067/3254067-uhd_2560_1440_25fps.mp4",
    isPrivate: false,
  },
  {
    id: "5",
    title: "Urban Loft Collection",
    price: 325000,
    address: "88 Downtown Ave, Chicago, IL",
    bedrooms: 3,
    bathrooms: 2,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80"],
    type: "Apartment",
    sqft: 1850,
    yearBuilt: 2018,
    description: "Industrial chic meets urban sophistication.",
    features: ["Exposed Brick", "High Ceilings", "Rooftop Access"],
    coordinates: { lat: 41.8781, lng: -87.6298 },
    videoUrl: "https://videos.pexels.com/video-files/7574566/7574566-hd_1920_1080_25fps.mp4",
    isPrivate: false,
  },
  {
    id: "6",
    title: "Coastal Retreat",
    price: 1200000,
    address: "12 Ocean Drive, Malibu, CA",
    bedrooms: 6,
    bathrooms: 4,
    status: "For Sale",
    image: "https://images.unsplash.com/photo-1605276374104-de8862a660de?w=1200&q=80",
    images: ["https://images.unsplash.com/photo-1605276374104-de8862a660de?w=1200&q=80"],
    type: "Residential",
    sqft: 5200,
    yearBuilt: 2022,
    description: "Experience coastal luxury at its peak.",
    features: ["Oceanfront", "Infinity Pool", "Beach Access"],
    coordinates: { lat: 34.0259, lng: -118.7798 },
    videoUrl: "https://videos.pexels.com/video-files/1869611/1869611-uhd_2560_1440_24fps.mp4",
    isPrivate: false,
  },
];

async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED_PROPERTIES, null, 2));
  }
}

async function readProperties(): Promise<Property[]> {
  await ensureDataFile();
  const data = await fs.readFile(DATA_FILE, "utf-8");
  const parsed = JSON.parse(data) as StoredProperty[];
  return parsed.map(normalizeProperty);
}

async function writeProperties(properties: Property[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(properties, null, 2));
}

export async function getAllProperties(): Promise<Property[]> {
  return readProperties();
}

export async function getPublicProperties(): Promise<Property[]> {
  const properties = await readProperties();
  return properties.filter((p) => !p.isPrivate);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  const properties = await readProperties();
  return properties.find((p) => p.id === id);
}

export async function getPublicPropertyById(id: string): Promise<Property | undefined> {
  const property = await getPropertyById(id);
  if (!property || property.isPrivate) return undefined;
  return property;
}

export type PropertyInput = Omit<Property, "id">;

export async function addProperty(input: PropertyInput): Promise<Property> {
  const properties = await readProperties();
  const id = String(Date.now());
  const property: Property = { ...input, id, isPrivate: input.isPrivate ?? false };
  properties.unshift(property);
  await writeProperties(properties);
  return property;
}

export async function updateProperty(id: string, input: PropertyInput): Promise<Property | null> {
  const properties = await readProperties();
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const updated: Property = { ...input, id, isPrivate: input.isPrivate ?? false };
  properties[index] = updated;
  await writeProperties(properties);
  return updated;
}

export async function togglePropertyPrivate(id: string): Promise<Property | null> {
  const properties = await readProperties();
  const index = properties.findIndex((p) => p.id === id);
  if (index === -1) return null;

  properties[index] = {
    ...properties[index],
    isPrivate: !properties[index].isPrivate,
  };
  await writeProperties(properties);
  return properties[index];
}

export async function deleteProperty(id: string): Promise<boolean> {
  const properties = await readProperties();
  const filtered = properties.filter((p) => p.id !== id);
  if (filtered.length === properties.length) return false;
  await writeProperties(filtered);
  return true;
}
