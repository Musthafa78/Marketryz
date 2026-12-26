import "server-only";
import { db } from "./db";
import { posts, type Post } from "@/lib/content/insights";
import { cases, type CaseStudy } from "@/lib/content/cases";
import { staticJobs, type Job } from "@/lib/content/site";

async function published<T>(table: string): Promise<T[]> {
  const r = await db()?.from(table).select("*").eq("published", true).order("created_at", { ascending: false });
  return (r?.data as T[]) ?? [];
}
const merge = <T extends { slug: string }>(a: T[], b: T[]) => [...a, ...b.filter((x) => !a.some((y) => y.slug === x.slug))];
const lines = (s = "") => s.split("\n").map((x) => x.trim()).filter(Boolean);
export async function getPosts(): Promise<Post[]> {
  const rows = await published<any>("posts");
  /* body: paragraphs separated by blank lines; the first line of each is its heading */
  return merge<Post>(rows.map((r) => ({ slug: r.slug, title: r.title, category: r.category, excerpt: r.excerpt ?? "", featured: r.featured, body: String(r.body ?? "").split(/\n\s*\n/).map((b) => { const [h, ...t] = b.split("\n"); return [h, t.join(" ")] as [string, string]; }) })), posts);
}
export async function getCases(): Promise<CaseStudy[]> {
  const rows = await published<any>("case_studies");
  return merge(rows.map((r) => ({ ...r, architecture: lines(r.architecture), stack: lines(r.stack), approach: lines(r.approach), impact: lines(r.impact) })), cases);
}
export async function getJobs(): Promise<Job[]> { return merge(await published<Job>("jobs"), staticJobs); }
export async function getSeo(path: string) { return (await db()?.from("seo").select("title,description").eq("path", path).maybeSingle())?.data ?? null; }
export async function getServiceOverride(slug: string) { return (await db()?.from("service_content").select("summary").eq("slug", slug).eq("published", true).maybeSingle())?.data ?? null; }
