import { notFound } from "next/navigation";
import { SolutionView } from "@/components/views/CatalogViews";
import { solutions as list, findSolution as find } from "@/lib/content/solutions";
import { pageMeta } from "@/lib/meta";
type P = { params: Promise<{ slug: string }> };
export const revalidate = 300;
export const generateStaticParams = () => list.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P) { const s = find((await params).slug); return s ? pageMeta(`/solutions/${s.slug}`, s.title, s.summary) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; if (!find(slug)) notFound(); return <SolutionView slug={slug} />; }
