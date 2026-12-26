import "server-only";
import { NextResponse } from "next/server";
import { ACCEPT, MAX_FILE } from "@/lib/schemas";

export const fail = (error: string, status = 400) => NextResponse.json({ ok: false, error }, { status });
/* Per-instance limiter. Use Redis/Upstash when running more than one instance. */
const hits = new Map<string, number[]>();
export function limited(req: Request, bucket: string, max = 5, windowMs = 60_000) {
  const ip = req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const key = `${bucket}:${ip}`, now = Date.now(), list = (hits.get(key) || []).filter((t) => now - t < windowMs);
  list.push(now); hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}
/** CSRF: browsers send Origin on cross-site writes; reject anything that is not this host. */
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin"); if (!origin) return false;
  try { return new URL(origin).host === (req.headers.get("x-forwarded-host") || req.headers.get("host")); } catch { return false; }
}
/** Honeypot plus minimum fill time. */
export const looksAutomated = (fd: FormData) => !!fd.get("website") || Number(fd.get("elapsed") || 0) < 3000;
export async function checkFile(file: File, extra: Record<string, number[]> = ACCEPT, max = MAX_FILE) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "";
  if (!extra[ext]) return { error: "Unsupported file type" };
  if (file.size > max) return { error: "File is too large" };
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!extra[ext].every((b, i) => bytes[i] === b)) return { error: "File content does not match its extension" };
  return { bytes, ext };
}
