import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { buildPropertyFromBody, revalidatePropertyPaths } from "@/lib/property-api";
import { addProperty, getAllProperties, getPublicProperties } from "@/lib/properties-store";

export async function GET() {
  const isAdmin = await isAdminAuthenticated();
  const properties = isAdmin ? await getAllProperties() : await getPublicProperties();
  return NextResponse.json(properties);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const property = await addProperty(buildPropertyFromBody(body));
    revalidatePropertyPaths(property.id);
    return NextResponse.json(property, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add property" }, { status: 500 });
  }
}
