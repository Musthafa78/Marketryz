import { db } from "@/lib/server/db";
import { limited, sameOrigin } from "@/lib/server/guard";
export async function POST(req: Request) {
  if (sameOrigin(req) && !limited(req, "track", 60)) {
    const { path } = await req.json().catch(() => ({}));
    if (typeof path === "string" && /^\/[a-z0-9\-/]{0,200}$/.test(path)) await db()?.from("page_views").insert({ path });
  }
  return new Response(null, { status: 204 });
}
