import { notFound } from "next/navigation";
import { CaseView } from "@/components/views/ContentViews";
import { getCases } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const x = (await getCases()).find((i) => i.slug === slug); return x ? pageMeta(`/case-studies/${slug}`, x.title, x.title) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; const all = await getCases(); if (!all.some((i) => i.slug === slug)) notFound(); return <CaseView slug={slug} cases={all} />; }
