import { notFound } from "next/navigation";
import { PostView } from "@/components/views/ContentViews";
import { getPosts } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P) { const { slug } = await params; const x = (await getPosts()).find((i) => i.slug === slug); return x ? pageMeta(`/insights/${slug}`, x.title, x.title) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; const all = await getPosts(); if (!all.some((i) => i.slug === slug)) notFound(); return <PostView slug={slug} posts={all} />; }
