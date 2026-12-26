"use client";
import Link from "next/link";
import { useState } from "react";
import { categories } from "@/lib/content/services";
import { solutions } from "@/lib/content/solutions";
import { industries } from "@/lib/content/industries";
import { brand, contact } from "@/lib/content/site";
import { submitJson } from "@/lib/submit";
import { newsletterSchema } from "@/lib/schemas";
import { Logo } from "./Header";

export function Newsletter() {
  const [email, setEmail] = useState(""), [ok, setOk] = useState(false), [state, setState] = useState<{ ok?: boolean; msg: string }>({ msg: "" });
  return <form noValidate className="w-full max-w-md" onSubmit={async (e) => { e.preventDefault(); const v = newsletterSchema.safeParse({ email, consent: ok }); if (!v.success) return setState({ msg: ok ? "Enter a valid email." : "Enter your email and tick the consent box." }); setState({ msg: "Sending…" }); const r = await submitJson("/api/newsletter", v.data); setState({ ok: r.ok, msg: r.ok ? "Subscribed. Thank you." : r.error! }); }}>
    <div className="flex gap-2"><input type="email" aria-label="Email address" placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} className="field !mt-0" /><button className="btn-primary">Subscribe</button></div>
    <label className="mt-2 flex items-start gap-2 text-xs text-muted"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-0.5" />I agree to receive email updates and can unsubscribe at any time.</label>
    <p role="status" className={`mt-2 text-xs ${state.ok ? "text-green-700" : "text-red-700"}`}>{state.msg}</p>
  </form>;
}
const Col = ({ title, links }: { title: string; links: [string, string][] }) => <div><h2 className="text-sm font-bold">{title}</h2><ul className="mt-4 space-y-2.5">{links.map(([a, h]) => <li key={a}><Link href={h} className="text-[13.5px] text-muted hover:text-brand">{a}</Link></li>)}</ul></div>;
export function Footer() {
  const social = [["LinkedIn", contact.linkedin], ["X", contact.x], ["YouTube", contact.youtube]];
  return <footer className="border-t border-line bg-mist">
    <div className="wrap flex flex-col gap-6 border-b border-line py-10 lg:flex-row lg:items-center lg:justify-between"><div><p className="h3">Practical notes on AI, engineering and quality</p><p className="mt-1 text-sm text-muted">Occasional email. No spam.</p></div><Newsletter /></div>
    <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-3"><Logo /><p className="mt-5 text-sm font-semibold">{brand.tagline}</p><p className="mt-2 text-sm text-muted">{brand.tagline2} AI, software, quality engineering, cloud and digital transformation.</p>
        <h2 className="mt-6 text-sm font-bold">Contact</h2><ul className="mt-2 space-y-1 text-[13.5px] text-muted"><li>{contact.email || "[Email to be configured]"}</li><li>{contact.phone || "[Phone to be configured]"}</li><li>{contact.address || "[Address to be configured]"}</li></ul>
        <ul className="mt-4 flex gap-4 text-[13.5px] font-semibold">{social.map(([n, u]) => <li key={n}>{u ? <a href={u} target="_blank" rel="noreferrer" className="hover:text-brand">{n}</a> : <span className="text-muted" title="Add the link in the environment settings">{n} (not set)</span>}</li>)}</ul></div>
      <div className="lg:col-span-2"><Col title="Services" links={categories.map((c) => [c.short, `/services/${c.slug}`])} /></div>
      <div className="lg:col-span-2"><Col title="Solutions" links={[...solutions.slice(0, 9).map((s) => [s.title, `/solutions/${s.slug}`] as [string, string]), ["All solutions", "/solutions"]]} /></div>
      <div className="lg:col-span-3"><Col title="Industries" links={[...industries.slice(0, 9).map((s) => [s.title, `/industries/${s.slug}`] as [string, string]), ["All industries", "/industries"]]} /></div>
      <div className="lg:col-span-2 space-y-8"><Col title="Explore" links={[["Technologies", "/technologies"], ["Insights and resources", "/insights"], ["Case studies", "/case-studies"], ["Careers", "/careers"], ["Company brochure", "/brochure"], ["About Marketryz", "/company/about"]]} /></div>
    </div>
    <div className="border-t border-line"><div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-5 text-[13px] text-muted">
      <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span><span className="ml-auto" />
      <Link href="/legal/privacy">Privacy policy</Link><Link href="/legal/terms">Terms and conditions</Link><Link href="/legal/cookies">Cookie policy</Link>
      <button onClick={() => window.dispatchEvent(new Event("cookie-prefs"))} className="hover:text-ink">Cookie preferences</button>
    </div></div>
  </footer>;
}
