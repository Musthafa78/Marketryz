"use client";
import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";
import { categories, findCategory, findSub, type Category, type Sub } from "@/lib/content/services";
import { methodology } from "@/lib/content/site";
import { PageHero, Cta, Faq, Icon, TLink, Arrow, Reveal } from "@/components/ui";

export function ServicesIndex() {
  const [q, setQ] = useState(""), [cat, setCat] = useState("all");
  const list = categories.filter((c) => cat === "all" || c.slug === cat).map((c) => ({ ...c, subs: c.subs.filter((s) => `${s.title} ${s.summary}`.toLowerCase().includes(q.toLowerCase())) })).filter((c) => c.subs.length);
  return <><PageHero crumbs={[["Services"]]} title="IT services, end to end" lead="Explore every practice and service. Filter by category or search for what you need." />
    <section className="section"><div className="wrap">
      <input aria-label="Filter services" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services, e.g. API testing" className="field max-w-md" />
      <div className="mt-4 flex flex-wrap gap-2"><button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>All</button>{categories.map((c) => <button key={c.slug} className="chip" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>{c.short}</button>)}</div>
      {!list.length && <p className="mt-12 text-muted">No service matches that. <Link href="/contact" className="text-brand underline">Ask the team.</Link></p>}
      {list.map((c) => <div key={c.slug} className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
        <div className="lg:col-span-4"><Icon name={c.icon} className="h-8 w-8 text-brand" /><h2 className="mt-4 text-2xl font-bold">{c.title}</h2><p className="mt-2 text-muted">{c.summary}</p><div className="mt-4"><TLink href={`/services/${c.slug}`}>Practice overview</TLink></div></div>
        <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-8">{c.subs.map((s) => <li key={s.slug} className="border-b border-line"><Link href={`/services/${s.slug}`} className="group block py-4"><span className="flex items-center justify-between gap-3 font-semibold group-hover:text-brand">{s.title}<Arrow /></span><span className="mt-1 block text-[13px] text-muted">{s.summary}</span></Link></li>)}</ul>
      </div>)}
    </div></section><Cta /></>;
}

function Detail({ c, sub, summary }: { c: Category; sub?: Sub; summary?: string }) {
  const title = sub?.title ?? c.title;
  const flow = ["Your need", sub ? sub.title : c.short, "Quality gates", "Production"];
  return <>
    <PageHero crumbs={[["Services", "/services"], ...(sub ? [[c.short, `/services/${c.slug}`] as [string, string]] : []), [title]]} title={title} lead={summary || sub?.summary || c.summary}
      aside={<div className="panel bg-white/70 p-5 backdrop-blur"><ol className="space-y-2">{flow.map((f, i) => <li key={f} className="flex items-center gap-3 text-sm font-semibold"><span className={`h-3 w-3 rounded-full ${i === 3 ? "bg-ember" : "bg-brand"}`} />{f}</li>)}</ol></div>}>
      <Link href="/contact" className="btn-primary">Request a consultation <Arrow /></Link><Link href="/solutions" className="btn-ghost">See related solutions</Link>
    </PageHero>
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-12"><h2 className="h2 lg:col-span-4">Service overview</h2><div className="lg:col-span-8">{sub && <p className="text-xl leading-relaxed">{sub.summary}</p>}<p className="lead mt-4">{c.overview}</p></div></div></section>
    <section className="section bg-mist"><div className="wrap"><h2 className="h2">Business challenges</h2><div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">{c.challenges.map(([a, b]) => <div key={a} className="bg-white p-7"><h3 className="h3">{a}</h3><p className="mt-2 text-sm text-muted">{b}</p></div>)}</div></div></section>
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-2">
      <Reveal><h2 className="h2">Our capabilities</h2><ul className="mt-8 divide-y divide-line border-y border-line">{[...(sub ? [sub.title + ": discovery and assessment", sub.title + ": design and implementation", sub.title + ": handover and support"] : []), ...c.capabilities].map((x) => <li key={x} className="flex gap-3 py-3.5 font-medium"><Check className="mt-1 h-4 w-4 shrink-0 text-brand" />{x}</li>)}</ul></Reveal>
      <Reveal delay={0.1}><h2 className="h2">Technology stack</h2><ul className="mt-8 flex flex-wrap gap-2">{c.stack.map((x) => <li key={x} className="rounded-md border border-line px-4 py-2.5 text-sm font-semibold">{x}</li>)}</ul><h2 className="h3 mt-12">Benefits</h2><dl className="mt-4 space-y-4">{c.benefits.map(([a, b]) => <div key={a} className="border-l-2 border-brand pl-4"><dt className="font-bold">{a}</dt><dd className="text-sm text-muted">{b}</dd></div>)}</dl></Reveal>
    </div></section>
    <section className="section bg-mist"><div className="wrap"><h2 className="h2">Delivery methodology</h2><ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{methodology.map(([n, d], i) => <li key={n} className="border-t-2 border-navy py-5"><span className="text-sm font-bold text-brand">{i + 1}. {n}</span><p className="mt-2 text-sm text-muted">{d}</p></li>)}</ol></div></section>
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-12"><h2 className="h2 lg:col-span-4">Industry use cases</h2><dl className="divide-y divide-line border-y border-line lg:col-span-8">{c.useCases.map(([a, b]) => <div key={a} className="grid gap-2 py-5 sm:grid-cols-4"><dt className="font-bold">{a}</dt><dd className="text-muted sm:col-span-3">{b}</dd></div>)}</dl></div></section>
    <section className="section border-t border-line"><div className="wrap"><h2 className="h2">Related services</h2><div className="mt-8 flex flex-wrap gap-2">{(sub ? c.subs.filter((s) => s.slug !== sub.slug).slice(c.subs.indexOf(sub) % 5, (c.subs.indexOf(sub) % 5) + 6) : c.subs).map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="chip">{s.title}</Link>)}</div>
      <div className="mt-8 grid gap-3 md:grid-cols-3">{c.related.map((r) => findCategory(r)!).map((r) => <Link key={r.slug} href={`/services/${r.slug}`} className="panel flex items-center gap-4 p-5 hover:border-brand"><Icon name={r.icon} className="h-6 w-6 text-brand" /><span className="font-bold">{r.short}</span></Link>)}</div></div></section>
    <section className="section bg-mist"><div className="wrap grid gap-12 lg:grid-cols-12"><h2 className="h2 lg:col-span-4">FAQs</h2><div className="lg:col-span-8"><Faq items={c.faqs} /></div></div></section>
    <Cta title={`Discuss ${/^[A-Z]{2}/.test(title) ? title : title.charAt(0).toLowerCase() + title.slice(1)} with us.`} />
  </>;
}
export function ServiceView({ slug, summary }: { slug: string; summary?: string }) {
  const c = findCategory(slug); if (c) return <Detail key={slug} c={c} summary={summary} />;
  const s = findSub(slug); if (s) return <Detail key={slug} c={s.category} sub={s} summary={summary} />;
  return null;
}
