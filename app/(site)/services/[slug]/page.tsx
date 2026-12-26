import { notFound } from "next/navigation";
import { ServiceView } from "@/components/views/ServiceViews";
import { categories, allSubs, findCategory, findSub } from "@/lib/content/services";
import { getServiceOverride } from "@/lib/server/content";
import { pageMeta } from "@/lib/meta";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => [...categories, ...allSubs].map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params; const s = findCategory(slug) ?? findSub(slug); return s ? pageMeta(`/services/${slug}`, s.title, s.summary) : {}; }
export default async function Page({ params }: P) {
  const { slug } = await params; const s = findCategory(slug) ?? findSub(slug); if (!s) notFound();
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary, provider: { "@type": "Organization", name: "Marketryz" } };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /><ServiceView slug={slug} summary={(await getServiceOverride(slug))?.summary} /></>;
}
