import { NextResponse } from "next/server";
import { findResource } from "@/lib/admin";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { fail, sameOrigin } from "@/lib/server/guard";

type Ctx = { params: Promise<{ resource: string }> };
async function guard(req: Request, ctx: Ctx) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  const r = findResource((await ctx.params).resource), user = await session();
  if (!user) return fail("Sign in required", 401);
  if (!r || !r.write.includes(user.role)) return fail("Not permitted", 403);
  return { r, user, sb: db()! };
}
/* Only declared fields can ever be written. */
function clean(r: NonNullable<ReturnType<typeof findResource>>, body: any, creating: boolean) {
  const out: Record<string, unknown> = {};
  for (const f of r.fields) {
    if (!(f.key in (body || {}))) { if (creating && f.required) return null; continue; }
    const v = f.type === "bool" ? !!body[f.key] : String(body[f.key] ?? "").slice(0, 20000);
    if (f.required && v === "") return null;
    if (f.options && v && !f.options.includes(v as string)) return null;
    out[f.key] = v;
  }
  return out;
}
const audit = (sb: any, actor: string, action: string, resource: string, record_id: string) => sb.from("audit_logs").insert({ actor, action, resource, record_id });

export async function POST(req: Request, ctx: Ctx) {
  const g = await guard(req, ctx); if (g instanceof NextResponse) return g;
  const values = clean(g.r, await req.json().catch(() => null), true); if (!g.r.create || !values) return fail("Check the required fields");
  const { data, error } = await g.sb.from(g.r.table).insert(values).select("id").single();
  if (error) return fail(error.code === "23505" ? "That value already exists" : "Could not save", 400);
  await audit(g.sb, g.user.email, "create", g.r.key, data.id); return NextResponse.json({ ok: true });
}
export async function PATCH(req: Request, ctx: Ctx) {
  const g = await guard(req, ctx); if (g instanceof NextResponse) return g;
  const body = await req.json().catch(() => null), values = clean(g.r, body, false); if (!body?.id || !values) return fail("Invalid data");
  const { error } = await g.sb.from(g.r.table).update(values).eq("id", body.id); if (error) return fail("Could not save");
  await audit(g.sb, g.user.email, "update", g.r.key, body.id); return NextResponse.json({ ok: true });
}
export async function DELETE(req: Request, ctx: Ctx) {
  const g = await guard(req, ctx); if (g instanceof NextResponse) return g;
  const id = new URL(req.url).searchParams.get("id"); if (!g.r.remove || !id) return fail("Not permitted", 403);
  const row = await g.sb.from(g.r.table).select("*").eq("id", id).maybeSingle();
  const { error } = await g.sb.from(g.r.table).delete().eq("id", id); if (error) return fail("Could not delete");
  if (row.data?.file_path) await g.sb.storage.from("private").remove([row.data.file_path]);
  if (g.r.key === "media" && row.data?.url) await g.sb.storage.from("media").remove([row.data.url.split("/").pop()]);
  await audit(g.sb, g.user.email, "delete", g.r.key, id); return NextResponse.json({ ok: true });
}
