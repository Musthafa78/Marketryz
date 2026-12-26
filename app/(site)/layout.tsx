import { SiteShell } from "@/components/SiteShell";
import { brand, siteUrl, contact } from "@/lib/content/site";
export default function Layout({ children }: { children: React.ReactNode }) {
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: brand.name, url: siteUrl, logo: `${siteUrl}/logo.png`, slogan: brand.tagline, ...(contact.email && { email: contact.email }), sameAs: [contact.linkedin, contact.x, contact.youtube].filter(Boolean) };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} /><SiteShell>{children}</SiteShell></>;
}
