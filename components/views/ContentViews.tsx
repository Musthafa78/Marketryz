"use client";
import Link from "next/link";
import { useState } from "react";
import { posts as staticPosts, postCategories, readingTime, type Post } from "@/lib/content/insights";
import { cases as staticCases, type CaseStudy } from "@/lib/content/cases";
import { findCategory } from "@/lib/content/services";
import { PageHero, Cta, Arrow, TLink } from "@/components/ui";
import { Newsletter } from "@/components/layout/Footer";

export function InsightsIndex({ posts = staticPosts }: { posts?: Post[] }) {
  const [q, setQ] = useState(""), [c, set] = useState("All");
  const list = posts.filter((p) => (c === "All" || p.category === c) && `${p.title} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase()));
  const featured = !q && c === "All" ? posts.filter((p) => p.featured).slice(0, 2) : [];
  return <><PageHero crumbs={[["Insights"]]} title="Insights and resources" lead="Practical writing on AI, software engineering, testing and cloud." />
    <section className="section"><div className="wrap">
      {featured.length > 0 && <div className="mb-14 grid gap-4 lg:grid-cols-2">{featured.map((p, i) => <Link key={p.slug} href={`/insights/${p.slug}`} className={`flex min-h-64 flex-col justify-end rounded-lg p-8 text-white ${i ? "bg-brand" : "bg-navy"}`}><p className="text-xs font-semibold text-white/70">Featured · {p.category}</p><h2 className="mt-3 text-2xl font-bold">{p.title}</h2><p className="mt-2 text-sm text-white/75">{p.excerpt}</p><p className="mt-4 text-xs text-white/70">{readingTime(p)} min read</p></Link>)}</div>}
      <input aria-label="Search articles" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} className="field max-w-md" />
      <div className="mt-4 flex flex-wrap gap-2">{["All", ...postCategories].map((x) => <button key={x} className="chip" aria-pressed={x === c} onClick={() => set(x)}>{x}</button>)}</div>
      <ul className="mt-8">{list.map((p) => <li key={p.slug} className="border-t border-line"><Link href={`/insights/${p.slug}`} className="group grid gap-2 py-6 lg:grid-cols-12"><span className="text-[13px] text-muted lg:col-span-3">{p.category} · {readingTime(p)} min</span><span className="lg:col-span-8"><span className="block text-xl font-bold group-hover:text-brand">{p.title}</span><span className="mt-1 block text-sm text-muted">{p.excerpt}</span></span><Arrow /></Link></li>)}</ul>
      {!list.length && <p className="border-t border-line py-10 text-muted">Nothing published here yet. Subscribe below to hear when it is.</p>}
    </div></section>
    <section className="section bg-mist"><div className="wrap flex flex-wrap justify-between gap-8"><h2 className="h2">Subscribe</h2><Newsletter /></div></section></>;
}
export function PostView({ slug, posts = staticPosts }: { slug: string; posts?: Post[] }) {
  const p = posts.find((x) => x.slug === slug); if (!p) return null;
  const related = [...posts.filter((x) => x.slug !== slug && x.category === p.category), ...posts.filter((x) => x.slug !== slug && x.category !== p.category)].slice(0, 3);
  return <><PageHero crumbs={[["Insights", "/insights"], [p.title]]} title={p.title} lead={p.excerpt}><span className="text-sm text-muted">{p.category} · {readingTime(p)} min read</span></PageHero>
    <article className="wrap max-w-3xl py-16">{p.body.map(([h, t]) => <section key={h} className="mb-9"><h2 className="text-2xl font-bold">{h}</h2><p className="mt-3 text-lg leading-relaxed text-ink/80">{t}</p></section>)}</article>
    <section className="section bg-mist"><div className="wrap"><h2 className="h2">Related articles</h2><div className="mt-8 grid gap-3 md:grid-cols-3">{related.map((r) => <Link key={r.slug} href={`/insights/${r.slug}`} className="panel p-6 hover:border-brand"><p className="text-xs text-muted">{r.category}</p><h3 className="h3 mt-2">{r.title}</h3></Link>)}</div></div></section></>;
}

const Label = () => <span className="rounded border border-amber-400 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">Illustrative scenario · not a client project</span>;
export function CasesIndex({ cases = staticCases }: { cases?: CaseStudy[] }) {
  const [f, set] = useState({ industry: "", technology: "", service: "" });
  const list = cases.filter((c) => (Object.keys(f) as (keyof typeof f)[]).every((k) => !f[k] || c[k] === f[k]));
  return <><PageHero crumbs={[["Case studies"]]} title="Solution scenarios" lead="Illustrative examples of how we would approach common problems. Real client stories will be published only with permission." />
    <section className="section"><div className="wrap"><div className="grid gap-3 sm:grid-cols-3">{(["industry", "technology", "service"] as const).map((k) => <label key={k} className="label capitalize">{k}<select className="field" value={f[k]} onChange={(e) => set({ ...f, [k]: e.target.value })}><option value="">All</option>{[...new Set(cases.map((c) => c[k]))].map((v) => <option key={v} value={v}>{k === "service" ? findCategory(v)?.short ?? v : v}</option>)}</select></label>)}</div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">{list.map((c) => <article key={c.slug} className="panel flex flex-col p-7"><div><Label /></div><p className="mt-6 text-[13px] text-muted">{c.industry} · {c.technology}</p><h2 className="mt-2 text-2xl font-bold">{c.title}</h2><p className="mt-2 text-sm text-muted">{c.challenge}</p><div className="mt-auto pt-6"><TLink href={`/case-studies/${c.slug}`}>Read the scenario</TLink></div></article>)}</div>
      {!list.length && <p className="mt-8 text-muted">No scenario matches all three filters.</p>}
    </div></section><Cta /></>;
}
export function CaseView({ slug, cases = staticCases }: { slug: string; cases?: CaseStudy[] }) {
  const c = cases.find((x) => x.slug === slug); if (!c) return null; const svc = findCategory(c.service);
  const row = (t: string, children: React.ReactNode) => <div className="grid gap-4 border-t border-line py-9 lg:grid-cols-12"><h2 className="h3 lg:col-span-3">{t}</h2><div className="lg:col-span-9">{children}</div></div>;
  const ul = (x: string[]) => <ul className="space-y-2">{x.map((i) => <li key={i} className="border-l-2 border-brand pl-3">{i}</li>)}</ul>;
  return <><PageHero crumbs={[["Case studies", "/case-studies"], [c.title]]} title={c.title} lead={`${c.industry} · ${c.technology}`}><Label /></PageHero>
    <section className="wrap py-14">{row("Business challenge", <p className="text-lg">{c.challenge}</p>)}{row("Proposed solution", <p className="text-lg">{c.solution}</p>)}
      {row("Technical architecture", <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">{c.architecture.map((a, i) => <li key={a} className="flex flex-1 items-center gap-2"><span className="flex h-full flex-1 items-center rounded-md border border-line bg-mist p-3 text-sm font-semibold">{a}</span>{i < c.architecture.length - 1 && <span aria-hidden className="hidden text-brand md:block">→</span>}</li>)}</ol>)}
      {row("Technology stack", <p>{c.stack.join(", ")}</p>)}{row("Implementation approach", ul(c.approach))}{row("Business impact", <>{ul(c.impact)}<p className="mt-3 text-sm text-muted">No results are claimed: this scenario has not been delivered.</p></>)}
      {svc && row("Related services", <TLink href={`/services/${svc.slug}`}>{svc.title}</TLink>)}</section><Cta /></>;
}
