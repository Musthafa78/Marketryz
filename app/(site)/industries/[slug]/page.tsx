import { notFound } from "next/navigation";
import { IndustryView } from "@/components/views/CatalogViews";
import { industries as list, findIndustry as find } from "@/lib/content/industries";
import { pageMeta } from "@/lib/meta";
type P = { params: Promise<{ slug: string }> };
export const revalidate = 300;
export const generateStaticParams = () => list.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P) { const s = find((await params).slug); return s ? pageMeta(`/industries/${s.slug}`, s.title, s.summary) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; if (!find(slug)) notFound(); return <IndustryView slug={slug} />; }
