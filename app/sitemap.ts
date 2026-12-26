import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/content/site";
import { index } from "@/lib/search";
import { getPosts, getCases, getJobs } from "@/lib/server/content";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const dynamic = [...(await getPosts()).map((p) => `/insights/${p.slug}`), ...(await getCases()).map((c) => `/case-studies/${c.slug}`), ...(await getJobs()).map((j) => `/careers/${j.slug}`)];
  const paths = new Set(["/", "/services", "/solutions", "/industries", "/insights", "/brochure", "/company/vision", "/company/mission", "/company/values", "/company/leadership", "/legal/terms", "/legal/cookies", ...index.map((i) => i.href), ...dynamic]);
  return [...paths].map((p) => ({ url: `${siteUrl}${p}` }));
}
