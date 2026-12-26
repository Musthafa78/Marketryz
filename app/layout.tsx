import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { brand, siteUrl } from "@/lib/content/site";
export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: { default: `${brand.name} | ${brand.tagline}`, template: `%s | ${brand.name}` }, description: "Artificial intelligence, software engineering, quality assurance, cloud and digital transformation services." };
export const viewport: Viewport = { themeColor: "#ffffff" };
export default function Root({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
