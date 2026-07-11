import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.get("admin-auth")?.value === "true";

  if (!isAuthenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const address = searchParams.get("address")?.trim();

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 });
  }

  const query = encodeURIComponent(`${address}, Kenya`);
  const response = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`,
    {
      headers: {
        "User-Agent": "KhidmaRealEstate/1.0 (admin geocoding)",
        Accept: "application/json",
      },
    }
  );

  if (!response.ok) {
    return NextResponse.json(
      { error: "Could not search for that address" },
      { status: 502 }
    );
  }

  const results = (await response.json()) as Array<{ lat: string; lon: string }>;

  if (!results.length) {
    return NextResponse.json(
      { error: "Address not found. Click the map to set the location manually." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    lat: parseFloat(results[0].lat),
    lng: parseFloat(results[0].lon),
  });
}
