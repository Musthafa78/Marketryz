import type { Metadata } from "next";
import { getSeo } from "./server/content";
import { brand } from "./content/site";
export async function pageMeta(path: string, title: string, description: string): Promise<Metadata> {
  const o = await getSeo(path); const t = o?.title || title, d = o?.description || description;
  return { title: t, description: d, alternates: { canonical: path }, openGraph: { title: `${t} | ${brand.name}`, description: d, url: path, siteName: brand.name, type: "website", images: ["/logo-full.png"] } };
}
