import { NextResponse } from "next/server";
import { fail, sameOrigin } from "@/lib/server/guard";
import { SESSION } from "@/lib/server/auth";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  const res = NextResponse.json({ ok: true }); res.cookies.delete(SESSION); return res;
}
