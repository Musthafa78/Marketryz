"use client";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { solutions, findSolution } from "@/lib/content/solutions";
import { industries, findIndustry } from "@/lib/content/industries";
import { findCategory } from "@/lib/content/services";
import { tech } from "@/lib/content/site";
import { PageHero, Cta, Icon, Arrow, TLink } from "@/components/ui";
import { LeadForm } from "@/components/forms/LeadForm";

const Note = () => <p className="rounded-md border border-line bg-white p-4 text-[13px] text-muted">This describes a solution capability we can design and build, not an off-the-shelf product.</p>;

export function SolutionsIndex() {
  const groups = ["All", ...new Set(solutions.map((s) => s.group))]; const [g, set] = useState("All");
  return <><PageHero crumbs={[["Solutions"]]} title="Enterprise solutions" lead="Solution capabilities and concepts we tailor to your processes and systems." />
    <section className="section"><div className="wrap"><div className="flex flex-wrap gap-2">{groups.map((x) => <button key={x} className="chip" aria-pressed={x === g} onClick={() => set(x)}>{x}</button>)}</div>
      <ul className="mt-8 grid gap-x-10 md:grid-cols-2">{solutions.filter((s) => g === "All" || s.group === g).map((s) => <li key={s.slug} className="border-t border-line"><Link href={`/solutions/${s.slug}`} className="group flex gap-5 py-6"><Icon name={s.icon} className="h-7 w-7 shrink-0 text-brand" /><span className="flex-1"><span className="block text-lg font-bold group-hover:text-brand">{s.title}</span><span className="mt-1 block text-sm text-muted">{s.summary}</span></span><Arrow /></Link></li>)}</ul>
    </div></section><Cta /></>;
}
export function SolutionView({ slug }: { slug: string }) {
  const s = findSolution(slug); if (!s) return null; const svc = findCategory(s.services[0])!;
  return <><PageHero key={slug} crumbs={[["Solutions", "/solutions"], [s.title]]} title={s.title} lead={s.summary} aside={<Note />}>
      <a href="#demo" onClick={(e) => { e.preventDefault(); document.getElementById("demo")?.scrollIntoView(); }} className="btn-primary">Request a demo <Arrow /></a></PageHero>
    <section className="section"><div className="wrap"><h2 className="h2">Features</h2><ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{s.features.map((f, i) => <li key={f} className="panel p-6"><span className="text-sm font-bold text-brand">0{i + 1}</span><p className="h3 mt-8">{f}</p></li>)}</ol></div></section>
    <section className="section bg-mist"><div className="wrap grid gap-12 lg:grid-cols-2"><div><h2 className="h2">Benefits</h2><p className="mt-2 text-sm text-muted">Intended outcomes; actual results depend on your data and process.</p><ul className="mt-6 space-y-3">{s.benefits.map((b) => <li key={b} className="flex gap-3 text-lg font-medium"><Check className="mt-1.5 h-4 w-4 text-brand" />{b}</li>)}</ul></div>
      <div><h2 className="h2">Use cases</h2><ul className="mt-8 divide-y divide-line border-y border-line">{s.useCases.map((u) => <li key={u} className="py-4 font-semibold">{u}</li>)}</ul><div className="mt-6"><TLink href={`/services/${svc.slug}`}>Delivered by our {svc.short} practice</TLink></div></div></div></section>
    <section id="demo" className="section"><div className="wrap grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="h2">Request a demo</h2><p className="lead mt-4">Tell us your scenario and we'll prepare a walkthrough around it.</p></div><div className="lg:col-span-8"><LeadForm key={slug} subject={`Demo: ${s.title}`} /></div></div></section></>;
}

export function IndustriesIndex() {
  return <><PageHero crumbs={[["Industries"]]} title="Industries we serve" lead="How our technology capabilities address the challenges specific to each sector." />
    <section className="section"><div className="wrap grid gap-px overflow-hidden sm:grid-cols-2 lg:grid-cols-4">{industries.map((s) => <Link key={s.slug} href={`/industries/${s.slug}`} className="group border-t border-line py-7 pr-6"><Icon name={s.icon} className="h-7 w-7 text-brand" /><h2 className="h3 mt-4 group-hover:text-brand">{s.title}</h2><p className="mt-2 text-sm text-muted">{s.summary}</p></Link>)}</div></section><Cta /></>;
}
export function IndustryView({ slug }: { slug: string }) {
  const s = findIndustry(slug); if (!s) return null;
  return <><PageHero crumbs={[["Industries", "/industries"], [s.title]]} title={`Technology for ${s.title.toLowerCase().replace("saas", "SaaS")}`} lead={s.summary}><Link href="/contact" className="btn-primary">Talk to an Expert <Arrow /></Link></PageHero>
    <section className="section"><div className="wrap"><h2 className="h2">Challenges and how we address them</h2><div className="mt-10">{s.challenges.map(([a, b], i) => <div key={a} className="grid gap-3 border-t border-line py-8 lg:grid-cols-12"><span className="text-sm font-bold text-ember lg:col-span-1">0{i + 1}</span><h3 className="text-xl font-bold lg:col-span-5">{a}</h3><p className="text-lg text-muted lg:col-span-6">{b}</p></div>)}</div></div></section>
    <section className="section bg-mist"><div className="wrap"><h2 className="h2">Relevant solutions</h2><div className="mt-8 grid gap-3 md:grid-cols-3">{s.solutions.map((x) => findSolution(x)!).map((x) => <Link key={x.slug} href={`/solutions/${x.slug}`} className="panel p-6 hover:border-brand"><Icon name={x.icon} className="h-7 w-7 text-brand" /><h3 className="h3 mt-4">{x.title}</h3><p className="mt-2 text-sm text-muted">{x.summary}</p></Link>)}</div></div></section><Cta /></>;
}

export function TechnologiesView() {
  const [q, setQ] = useState(""), [k, set] = useState("All");
  const list = Object.entries(tech).filter(([n]) => k === "All" || n === k).map(([n, v]) => [n, v.filter((x) => x.toLowerCase().includes(q.toLowerCase()))] as const).filter(([, v]) => v.length);
  return <><PageHero crumbs={[["Technologies"]]} title="Technology hub" lead="The tools we work with. Listing a technology does not imply a partnership or certification." />
    <section className="section"><div className="wrap"><input aria-label="Search technologies" placeholder="Search technologies" value={q} onChange={(e) => setQ(e.target.value)} className="field max-w-md" />
      <div className="mt-4 flex flex-wrap gap-2">{["All", ...Object.keys(tech)].map((x) => <button key={x} className="chip" aria-pressed={x === k} onClick={() => set(x)}>{x}</button>)}</div>
      {!list.length && <p className="mt-10 text-muted">No technology matches that search.</p>}
      {list.map(([n, v]) => <div key={n} className="mt-10 grid gap-5 border-t border-line pt-8 lg:grid-cols-12"><h2 className="h3 lg:col-span-3">{n}</h2><ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-9">{v.map((t) => <li key={t} className="panel flex items-center gap-3 p-4 text-sm font-bold"><span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-mist text-xs text-brand">{t.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}</span>{t}</li>)}</ul></div>)}
    </div></section><Cta /></>;
}
