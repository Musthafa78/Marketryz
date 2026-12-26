import { NextResponse } from "next/server";
import { findResource } from "@/lib/admin";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { fail } from "@/lib/server/guard";
/* Short-lived signed link to an enquiry attachment or resume. */
export async function GET(req: Request) {
  const u = new URL(req.url), r = findResource(u.searchParams.get("resource") || ""), user = await session();
  if (!user || !r || !["leads", "applications"].includes(r.key) || !r.read.includes(user.role) || user.role === "viewer") return fail("Not permitted", 403);
  const sb = db()!; const row = await sb.from(r.table).select("file_path").eq("id", u.searchParams.get("id")!).maybeSingle();
  if (!row.data?.file_path) return fail("No file", 404);
  const link = await sb.storage.from("private").createSignedUrl(row.data.file_path, 60, { download: true });
  return link.data ? NextResponse.redirect(link.data.signedUrl) : fail("File unavailable", 404);
}
