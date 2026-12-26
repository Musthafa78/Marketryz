import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { fail, sameOrigin, checkFile } from "@/lib/server/guard";
const TYPES = { png: [0x89, 0x50, 0x4e, 0x47], jpg: [0xff, 0xd8, 0xff], jpeg: [0xff, 0xd8, 0xff], webp: [0x52, 0x49, 0x46, 0x46], pdf: [0x25, 0x50, 0x44, 0x46] };
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  const user = await session(); if (!user || !["admin", "editor"].includes(user.role)) return fail("Not permitted", 403);
  const file = (await req.formData()).get("file"); if (!(file instanceof File)) return fail("Choose a file");
  const c = await checkFile(file, TYPES); if (c.error) return fail(c.error);
  const sb = db()!, path = `${randomUUID()}.${c.ext}`;
  const up = await sb.storage.from("media").upload(path, c.bytes!, { contentType: c.ext === "pdf" ? "application/pdf" : `image/${c.ext === "jpg" ? "jpeg" : c.ext}` });
  if (up.error) return fail("Upload failed", 502);
  const { data } = await sb.from("media").insert({ name: file.name.slice(0, 200), url: sb.storage.from("media").getPublicUrl(path).data.publicUrl }).select("id").single();
  await sb.from("audit_logs").insert({ actor: user.email, action: "create", resource: "media", record_id: data?.id });
  return NextResponse.json({ ok: true });
}
