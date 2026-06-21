import { cookies } from "next/headers";

const ADMIN_COOKIE = "admin-auth";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "khidma2024";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === "true";
}

export { ADMIN_COOKIE };
