import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/authOptions";

export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  if (!session || role !== "ADMIN") {
    return null;
  }
  return session;
}