import { notFound } from "next/navigation";
import { JobView } from "@/components/views/CompanyViews";
import { getJobs } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const x = (await getJobs()).find((i) => i.slug === slug); return x ? pageMeta(`/careers/${slug}`, x.title, x.title) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; const all = await getJobs(); if (!all.some((i) => i.slug === slug)) notFound(); return <JobView slug={slug} jobs={all} />; }
