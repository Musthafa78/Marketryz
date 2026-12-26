"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X, Search as SearchIcon } from "lucide-react";
import { categories } from "@/lib/content/services";
import { solutions } from "@/lib/content/solutions";
import { industries } from "@/lib/content/industries";
import { tech } from "@/lib/content/site";
import { postCategories } from "@/lib/content/insights";
import { LOGO_FULL } from "@/lib/logo";
import { t } from "@/lib/i18n";
import { Icon, TLink } from "@/components/ui";

export function Logo() {
  return <Link href="/" aria-label="Marketryz, home" className="flex shrink-0 items-center">
    <img src={LOGO_FULL} alt="Marketryz" width={720} height={145} className="h-8 w-auto sm:h-9" />
  </Link>;
}
const menus = ["services", "solutions", "industries", "technologies", "insights", "company"] as const;
type M = (typeof menus)[number];
const company: [string, string, string][] = [["About Marketryz", "/company/about", "Who we are and how we work"], ["Vision", "/company/vision", "The future we are working towards"], ["Mission", "/company/mission", "What we set out to do"], ["Values", "/company/values", "How we make decisions"], ["Leadership", "/company/leadership", "Governance and accountability"], ["Innovation", "/company/innovation", "How we explore new technology"], ["Engagement models", "/company/engagement-models", "Ways to work with us"], ["Case studies", "/case-studies", "Illustrative solution scenarios"]];
const Item = ({ href, icon, title, text }: { href: string; icon?: string; title: string; text?: string }) => <Link href={href} className="group flex gap-3 rounded-md p-2.5 hover:bg-mist">
  {icon && <Icon name={icon} className="mt-0.5 h-5 w-5 shrink-0 text-brand" />}
  <span><span className="block text-[13.5px] font-semibold group-hover:text-brand">{title}</span>{text && <span className="mt-0.5 line-clamp-2 block text-[12.5px] leading-snug text-muted">{text}</span>}</span>
</Link>;

function Panel({ menu }: { menu: M }) {
  const [cat, setCat] = useState(0);
  if (menu === "services") { const c = categories[cat]; return <div className="grid grid-cols-12 gap-6">
    <ul className="col-span-3 border-r border-line pr-4">{categories.map((x, i) => <li key={x.slug}><Link href={`/services/${x.slug}`} onMouseEnter={() => setCat(i)} onFocus={() => setCat(i)} className={`flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-semibold ${i === cat ? "bg-mist text-brand" : ""}`}><Icon name={x.icon} className="h-4 w-4" />{x.short}</Link></li>)}</ul>
    <div className="col-span-6"><p className="text-[13px] text-muted">{c.summary}</p><ul className="mt-3 grid grid-cols-2 gap-x-4">{c.subs.slice(0, 14).map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="block py-1.5 text-[13px] hover:text-brand">{s.title}</Link></li>)}</ul><div className="mt-3"><TLink href={`/services/${c.slug}`}>All {c.subs.length} {c.short} services</TLink></div></div>
    <div className="col-span-3 rounded-md bg-navy p-5 text-white"><p className="text-xs font-semibold text-cyan">Featured solution</p><p className="mt-2 font-bold">Enterprise knowledge assistants</p><p className="mt-2 text-[13px] text-white/70">Permission-aware answers across your documents, with sources.</p><Link href="/solutions/enterprise-knowledge-assistants" className="mt-4 inline-block text-sm font-semibold underline underline-offset-4">View solution</Link></div>
  </div>; }
  if (menu === "solutions") return <><div className="grid grid-cols-4 gap-x-3">{solutions.slice(0, 16).map((s) => <Item key={s.slug} href={`/solutions/${s.slug}`} icon={s.icon} title={s.title} text={s.summary} />)}</div><div className="mt-3 border-t border-line pt-4"><TLink href="/solutions">All {solutions.length} solution capabilities</TLink></div></>;
  if (menu === "industries") return <><div className="grid grid-cols-4 gap-x-3">{industries.map((s) => <Item key={s.slug} href={`/industries/${s.slug}`} icon={s.icon} title={s.title} text={s.summary} />)}</div></>;
  if (menu === "technologies") return <><div className="grid grid-cols-5 gap-6">{Object.entries(tech).map(([k, v]) => <div key={k}><Link href="/technologies" className="text-[13px] font-bold hover:text-brand">{k}</Link><p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{v.slice(0, 5).join(", ")}</p></div>)}</div><div className="mt-5 border-t border-line pt-4"><TLink href="/technologies">Open the technology hub</TLink></div></>;
  if (menu === "insights") return <div className="grid grid-cols-3 gap-x-4">{postCategories.map((p) => <Item key={p} href="/insights" title={p} />)}</div>;
  return <div className="grid grid-cols-4 gap-x-3">{company.map(([a, h, d]) => <Item key={h} href={h} title={a} text={d} />)}</div>;
}

export function Header() {
  const [open, setOpen] = useState<M | null>(null), [mobile, setMobile] = useState(false), [sub, setSub] = useState<M | null>(null);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile]);
  const mobileLinks: Record<M, [string, string][]> = {
    services: [["All services", "/services"], ...categories.map((c) => [c.short, `/services/${c.slug}`] as [string, string])],
    solutions: [["All solutions", "/solutions"], ...solutions.map((c) => [c.title, `/solutions/${c.slug}`] as [string, string])],
    industries: [["All industries", "/industries"], ...industries.map((c) => [c.title, `/industries/${c.slug}`] as [string, string])],
    technologies: [["Technology hub", "/technologies"]], insights: [["Knowledge centre", "/insights"]], company: company.map(([a, h]) => [a, h]),
  };
  return <header className="sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur-md" onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
    onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
    <a href="#main" onClick={(e) => { e.preventDefault(); const m = document.getElementById("main"); m?.focus(); m?.scrollIntoView(); }} className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded focus:bg-navy focus:px-3 focus:py-2 focus:text-white">Skip to content</a>
    <div className="mx-auto flex h-[72px] max-w-[88rem] items-center gap-4 px-5">
      <Logo />
      <nav aria-label="Primary" className="ml-4 hidden items-center xl:flex">
        <Link href="/" onMouseEnter={() => setOpen(null)} className="px-2.5 py-2 text-[13.5px] font-semibold hover:text-brand">{t("home")}</Link>
        {menus.map((m) => <button key={m} aria-expanded={open === m} onMouseEnter={() => setOpen(m)} onClick={() => setOpen(open === m ? null : m)} className={`flex items-center gap-0.5 px-2.5 py-2 text-[13.5px] font-semibold ${open === m || path.startsWith(`/${m}`) ? "text-brand" : ""}`}>{t(m)}<ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform ${open === m ? "rotate-180" : ""}`} /></button>)}
        {(["careers", "contact"] as const).map((k) => <Link key={k} href={`/${k}`} onMouseEnter={() => setOpen(null)} className="px-2.5 py-2 text-[13.5px] font-semibold hover:text-brand">{t(k)}</Link>)}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        <button onClick={() => window.dispatchEvent(new Event("open-search"))} aria-label="Search (Control or Command K)" className="flex items-center gap-2 rounded-md border border-line px-2.5 py-2 text-muted hover:border-ink hover:text-ink"><SearchIcon className="h-4 w-4" /><kbd className="hidden text-[11px] 2xl:inline">Ctrl K</kbd></button>
        <Link href="/services" className="btn-ghost hidden !py-2.5 2xl:inline-flex">{t("explore")}</Link>
        <Link href="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex">{t("talk")}</Link>
        <button className="p-2 xl:hidden" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
      </div>
    </div>
    {open && <div className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_30px_50px_-30px_rgba(11,22,48,.25)] xl:block"><div className="wrap max-h-[calc(100vh-90px)] overflow-auto py-6"><Panel key={open} menu={open} /></div></div>}
    {mobile && <nav aria-label="Mobile" className="h-[calc(100dvh-72px)] overflow-auto border-t border-line bg-white px-5 pb-10 xl:hidden">
      <Link href="/" className="block border-b border-line py-3.5 font-semibold">Home</Link>
      {menus.map((m) => <div key={m} className="border-b border-line"><button className="flex w-full items-center justify-between py-3.5 font-semibold" aria-expanded={sub === m} onClick={() => setSub(sub === m ? null : m)}>{t(m)}<ChevronDown className={`h-4 w-4 ${sub === m ? "rotate-180" : ""}`} /></button>
        {sub === m && <ul className="pb-3">{mobileLinks[m].map(([a, h]) => <li key={h}><Link href={h} className="block py-2 text-sm text-muted">{a}</Link></li>)}</ul>}</div>)}
      {(["careers", "contact"] as const).map((k) => <Link key={k} href={`/${k}`} className="block border-b border-line py-3.5 font-semibold">{t(k)}</Link>)}
      <div className="mt-6 grid gap-3"><Link href="/contact" className="btn-primary">{t("talk")}</Link><Link href="/services" className="btn-ghost">{t("explore")}</Link></div>
    </nav>}
  </header>;
}
