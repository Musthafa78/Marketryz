import "server-only";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import type { ZodTypeAny } from "zod";
import { db } from "./db";
import { fail, limited, sameOrigin, looksAutomated, checkFile } from "./guard";
import { notify } from "./notify";

export async function handleForm(req: Request, o: { bucket: string; table: string; schema: ZodTypeAny; subject: string; requireFile?: boolean; map: (d: any) => Record<string, unknown> }) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  if (limited(req, o.bucket)) return fail("Too many attempts. Please wait a minute.", 429);
  if (Number(req.headers.get("content-length") || 0) > 5 * 1024 * 1024) return fail("Upload is too large", 413);
  const fd = await req.formData().catch(() => null); if (!fd) return fail("Invalid form data");
  if (looksAutomated(fd)) return fail("Submission rejected by spam protection. Wait a few seconds and try again.");
  let json: unknown; try { json = JSON.parse(String(fd.get("payload"))); } catch { return fail("Invalid form data"); }
  const parsed = o.schema.safeParse(json); if (!parsed.success) return fail(parsed.error.issues[0].message);
  const sb = db(); if (!sb) return fail("Not sent: the database is not configured, so nothing was stored.", 503);
  let path: string | null = null; const file = fd.get("file");
  if (file instanceof File && file.size) {
    const c = await checkFile(file); if (c.error) return fail(c.error);
    path = `${o.bucket}/${randomUUID()}.${c.ext}`;
    const up = await sb.storage.from("private").upload(path, c.bytes!, { contentType: "application/octet-stream" });
    if (up.error) return fail("The file could not be stored. Nothing was submitted.", 502);
  } else if (o.requireFile) return fail("A resume is required");
  const record = { ...o.map(parsed.data), file_path: path };
  const { data, error } = await sb.from(o.table).insert(record).select("id").single();
  if (error) { console.error(error.message); if (path) await sb.storage.from("private").remove([path]); return fail("Your submission could not be saved.", 500); }
  await notify(o.subject, record);
  return NextResponse.json({ ok: true, reference: String(data.id).slice(0, 8).toUpperCase() });
}
