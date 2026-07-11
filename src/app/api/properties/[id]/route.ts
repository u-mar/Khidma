import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { buildPropertyFromBody, revalidatePropertyPaths } from "@/lib/property-api";
import {
  deleteProperty,
  getPropertyById,
  getPublicPropertyById,
  togglePropertyPrivate,
  updateProperty,
} from "@/lib/properties-store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const isAdmin = await isAdminAuthenticated();
  const property = isAdmin
    ? await getPropertyById(id)
    : await getPublicPropertyById(id);

  if (!property) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json(property);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  try {
    const body = await request.json();
    const property = await updateProperty(id, buildPropertyFromBody(body));

    if (!property) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    revalidatePropertyPaths(id);
    return NextResponse.json(property);
  } catch {
    return NextResponse.json({ error: "Failed to update property" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();

  if (body.action === "togglePrivate") {
    const property = await togglePropertyPrivate(id);
    if (!property) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    revalidatePropertyPaths(id);
    return NextResponse.json(property);
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await deleteProperty(id);

  if (!deleted) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  revalidatePropertyPaths(id);
  return NextResponse.json({ success: true });
}
