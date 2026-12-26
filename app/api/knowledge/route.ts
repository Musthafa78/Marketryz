import { NextResponse } from "next/server";
import { db } from "@/lib/server/db";
export const revalidate = 300;
export async function GET() {
  const r = await db()?.from("knowledge").select("keywords,answer,link_label,link_href").eq("published", true);
  return NextResponse.json(r?.data ?? []);
}
