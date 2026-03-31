import { cookies } from "next/headers";
import { students } from "./data";

export async function getSession() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("forge-session")?.value;
  if (!sessionId) return null;
  return students.find((s) => s.id === sessionId) ?? null;
}
