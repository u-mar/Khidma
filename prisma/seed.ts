import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

async function main() {
  const filePath = path.join(process.cwd(), "data", "properties.json");
  let seedData: Array<Record<string, unknown>> = [];

  if (fs.existsSync(filePath)) {
    seedData = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }

  if (seedData.length === 0) {
    console.log("No seed data found in data/properties.json");
    return;
  }

  const count = await prisma.property.count();
  if (count > 0) {
    console.log(`Database already has ${count} properties. Skipping seed.`);
    return;
  }

  for (const item of seedData) {
    const coords = item.coordinates as { lat: number; lng: number };

    await prisma.property.create({
      data: {
        title: String(item.title),
        price: Number(item.price),
        address: String(item.address),
        bedrooms: Number(item.bedrooms),
        bathrooms: Number(item.bathrooms),
        status: String(item.status),
        image: String(item.image),
        images: Array.isArray(item.images) ? (item.images as string[]) : [String(item.image)],
        type: String(item.type),
        sqft: Number(item.sqft),
        yearBuilt: Number(item.yearBuilt),
        description: String(item.description),
        features: Array.isArray(item.features) ? (item.features as string[]) : [],
        lat: coords.lat,
        lng: coords.lng,
        videoUrl: String(item.videoUrl ?? ""),
        isPrivate: Boolean(item.isPrivate ?? false),
      },
    });
  }

  console.log(`Seeded ${seedData.length} properties.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
