import { redirect } from "next/navigation";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { Overview } from "@/components/admin/AdminUI";
import { findResource } from "@/lib/admin";

const tally = (rows: any[], k: string): [string, number][] => Object.entries(rows.reduce((a, r) => ((a[r[k]] = (a[r[k]] || 0) + 1), a), {} as Record<string, number>)).sort((a, b) => (b[1] as number) - (a[1] as number)).slice(0, 8) as [string, number][];
export default async function Page() {
  const user = await session(); if (!user) redirect("/admin/login");
  const sb = db()!; const can = (k: string) => findResource(k)!.read.includes(user.role);
  const count = async (k: string) => (can(k) ? (await sb.from(findResource(k)!.table).select("*", { count: "exact", head: true })).count ?? 0 : 0);
  const leads = can("leads") ? (await sb.from("leads").select("id,full_name,company,service,created_at").order("created_at", { ascending: false }).limit(500)).data ?? [] : [];
  const views = user.role === "admin" || user.role === "editor" ? (await sb.from("page_views").select("path").order("created_at", { ascending: false }).limit(5000)).data ?? [] : [];
  const stats: [string, number][] = [["Leads", await count("leads")], ["Applications", await count("applications")], ["Subscribers", await count("subscribers")], ["Published posts", await count("posts")]];
  return <Overview stats={stats} leads={leads.slice(0, 6)} byService={tally(leads, "service")} views={tally(views, "path")} />;
}
