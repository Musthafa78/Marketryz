import "server-only";
import { cookies } from "next/headers";
import { db } from "./db";
import type { Role } from "@/lib/admin";
export const SESSION = "marketryz_admin";
export async function session(): Promise<{ email: string; role: Role } | null> {
  const token = (await cookies()).get(SESSION)?.value, sb = db();
  if (!token || !sb) return null;
  const { data } = await sb.auth.getUser(token); if (!data.user) return null;
  const p = await sb.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
  return p.data ? { email: data.user.email!, role: p.data.role as Role } : null;
}
