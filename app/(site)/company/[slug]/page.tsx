import { notFound } from "next/navigation";
import { CompanyView } from "@/components/views/CompanyViews";
import { pageMeta } from "@/lib/meta";
import { brand } from "@/lib/content/site";
const titles: Record<string, string> = { about: "About Marketryz", vision: "Our Vision", mission: "Our Mission", values: "Our Values", leadership: "Leadership", innovation: "Innovation", "engagement-models": "Engagement Models" };
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => Object.keys(titles).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params; return titles[slug] ? pageMeta(`/company/${slug}`, titles[slug], brand.tagline2) : {}; }
export default async function Page({ params }: P) { const { slug } = await params; if (!titles[slug]) notFound(); return <CompanyView slug={slug} />; }
