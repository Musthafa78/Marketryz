import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { fail, limited, sameOrigin } from "@/lib/server/guard";
import { SESSION } from "@/lib/server/auth";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Request origin not allowed", 403);
  if (limited(req, "login", 5, 15 * 60_000)) return fail("Too many attempts. Try again later.", 429);
  const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = process.env;
  if (!url || !key) return fail("Authentication is not configured", 503);
  const { email, password } = await req.json().catch(() => ({}));
  const { data, error } = await createClient(url, key, { auth: { persistSession: false } }).auth.signInWithPassword({ email: String(email), password: String(password) });
  if (error || !data.session) return fail("Invalid email or password", 401);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION, data.session.access_token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: data.session.expires_in });
  return res;
}
