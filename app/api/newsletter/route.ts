import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/schemas";
import { db } from "@/lib/server/db";
import { fail, limited, sameOrigin } from "@/lib/server/guard";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  if (limited(req, "newsletter", 3)) return fail("Too many attempts. Please wait a minute.", 429);
  const p = newsletterSchema.safeParse(await req.json().catch(() => null)); if (!p.success) return fail("Enter a valid email and accept consent");
  const sb = db(); if (!sb) return fail("Not subscribed: the database is not configured.", 503);
  const { error } = await sb.from("subscribers").upsert({ email: p.data.email.toLowerCase() }, { onConflict: "email", ignoreDuplicates: true });
  return error ? fail("Could not subscribe", 500) : NextResponse.json({ ok: true });
}
