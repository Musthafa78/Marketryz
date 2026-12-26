import { notFound, redirect } from "next/navigation";
import { findResource } from "@/lib/admin";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { ResourceTable } from "@/components/admin/AdminUI";
export default async function Page({ params }: { params: Promise<{ resource: string }> }) {
  const r = findResource((await params).resource); if (!r) notFound();
  const user = await session(); if (!user) redirect("/admin/login");
  if (!r.read.includes(user.role)) return <p>Your role does not have access to {r.label}.</p>;
  const q = db()!.from(r.table).select("*").limit(1000);
  const { data } = await (r.columns.includes("created_at") ? q.order("created_at", { ascending: false }) : q);
  return <ResourceTable key={r.key} resource={r} rows={data ?? []} role={user.role} />;
}
