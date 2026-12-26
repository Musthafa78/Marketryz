import { notFound } from "next/navigation";
import { LegalView } from "@/components/views/CompanyViews";
const titles: Record<string, string> = { privacy: "Privacy Policy", terms: "Terms and Conditions", cookies: "Cookie Policy" };
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => Object.keys(titles).map((slug) => ({ slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params; return { title: titles[slug], alternates: { canonical: `/legal/${slug}` } }; }
export default async function Page({ params }: P) { const { slug } = await params; if (!titles[slug]) notFound(); return <LegalView slug={slug} />; }
