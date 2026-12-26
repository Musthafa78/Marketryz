"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { categories } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { methodology, why, models, tech, contact } from "@/lib/content/site";
import { Icon, Reveal, TLink, Arrow } from "@/components/ui";

export function Intro() {
  const chain = ["Design", "Develop", "Test", "Deploy", "Automate", "Scale"];
  return <section className="section"><div className="wrap grid gap-12 lg:grid-cols-12">
    <Reveal className="lg:col-span-5"><h2 className="h2">Technology Expertise.<br />Business Impact.</h2></Reveal>
    <Reveal className="lg:col-span-7" delay={0.1}><p className="text-xl leading-relaxed text-ink">Marketryz is an end-to-end technology partner that helps organizations design, develop, test, deploy, automate and scale digital products.</p><p className="lead mt-5">One team across strategy, engineering, quality and operations, so decisions made early still hold up in production.</p>
      <svg viewBox="0 0 660 70" className="mt-10 w-full" role="img" aria-label={chain.join(", then ")}><path className="flow" d="M45 22H615" stroke="#2563EB" strokeWidth="1.5" fill="none" />{chain.map((c, i) => <g key={c}><circle cx={45 + i * 114} cy="22" r="9" fill="#fff" stroke={i === 5 ? "#4F46E5" : "#2563EB"} strokeWidth="2.5" /><text x={45 + i * 114} y="58" textAnchor="middle" fontSize="15" fontWeight="600" fill="#101828">{c}</text></g>)}</svg>
    </Reveal>
  </div></section>;
}

const spans = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-6", "lg:col-span-6", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
export function Services({ heading = true }: { heading?: boolean }) {
  return <section className="section bg-mist"><div className="wrap">
    {heading && <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><h2 className="h2">Services across the whole lifecycle</h2><p className="lead mt-4 max-w-xl">Eleven practices that work on their own or as one delivery team.</p></div><TLink href="/services">View all services</TLink></Reveal>}
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
      {categories.map((c, i) => { const hero = i === 0; return <Reveal key={c.slug} delay={(i % 3) * 0.05} className={`${spans[i]} ${hero ? "sm:col-span-2" : ""}`}>
        <article className={`tile group relative flex h-full flex-col overflow-hidden rounded-lg border p-7 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_20px_40px_-24px_rgba(11,22,48,.35)] ${hero ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-brand"}`}>
          <span className={`tile-icon inline-block w-fit ${hero ? "text-cyan" : "text-brand"}`}><Icon name={c.icon} className="h-8 w-8" /></span>
          <h3 className={`mt-5 ${hero ? "text-3xl font-bold tracking-tight" : "h3"}`}>{c.title}</h3>
          <p className={`mt-2 text-sm ${hero ? "max-w-md text-base text-white/70" : "text-muted"}`}>{c.summary}</p>
          <ul className="mt-4 space-y-1.5">{c.capabilities.map((x) => <li key={x} className={`flex gap-2 text-[13px] ${hero ? "text-white/85" : ""}`}><Check aria-hidden className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${hero ? "text-cyan" : "text-brand"}`} />{x}</li>)}</ul>
          {hero && <svg aria-hidden viewBox="0 0 560 210" className="mt-8 hidden w-full lg:block">{[["Your data", 0, 80], ["Retrieval", 145, 80], ["Agents", 290, 15], ["Models", 290, 145], ["Your apps", 440, 80]].map(([l, x, y]) => <g key={l as string}><rect x={x as number} y={y as number} width="118" height="46" rx="6" fill="#ffffff0d" stroke="#ffffff30" /><text x={(x as number) + 59} y={(y as number) + 28} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">{l}</text></g>)}<path className="flow" fill="none" stroke="#06B6D4" strokeWidth="1.5" d="M118 103H145M263 103L290 38M263 103L290 168M408 38L440 103M408 168L440 103M349 61V145" /></svg>}
          <div className="mt-auto pt-6"><Link href={`/services/${c.slug}`} className={`tlink after:absolute after:inset-0 ${hero ? "!text-cyan" : ""}`}>Explore service<span className="sr-only">: {c.title}</span><Arrow /></Link></div>
        </article>
      </Reveal>; })}
    </div>
  </div></section>;
}

export function IndustriesSection() {
  const [i, set] = useState(0); const x = industries[i];
  return <section className="section"><div className="wrap">
    <div className="flex flex-wrap items-end justify-between gap-6"><div><h2 className="h2">Industries we serve</h2><p className="lead mt-4 max-w-xl">The same engineering, applied to the problems your sector actually has.</p></div><TLink href="/industries">All industries</TLink></div>
    <div className="mt-12 grid gap-8 lg:grid-cols-12">
      <ul className="grid grid-cols-2 gap-x-4 lg:col-span-6">{industries.map((s, k) => <li key={s.slug}><button onClick={() => set(k)} onMouseEnter={() => set(k)} aria-pressed={k === i} className={`flex h-full w-full items-center gap-3 border-b py-3.5 text-left text-sm font-semibold ${k === i ? "border-brand text-brand" : "border-line"}`}><Icon name={s.icon} className="h-4 w-4 shrink-0" />{s.title}</button></li>)}</ul>
      <div className="lg:col-span-6"><AnimatePresence mode="wait"><motion.div key={x.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="rounded-lg bg-mist p-7 sm:p-9">
        <Icon name={x.icon} className="h-8 w-8 text-brand" /><h3 className="mt-4 text-2xl font-bold">{x.title}</h3><p className="mt-2 text-muted">{x.summary}</p>
        <dl className="mt-6 divide-y divide-line border-y border-line">{x.challenges.map(([a, b]) => <div key={a} className="grid gap-1 py-4 sm:grid-cols-2 sm:gap-6"><dt className="text-sm text-muted">{a}</dt><dd className="text-sm font-semibold">{b}</dd></div>)}</dl>
        <div className="mt-6"><TLink href={`/industries/${x.slug}`}>How we help {x.title.toLowerCase()}</TLink></div>
      </motion.div></AnimatePresence></div>
    </div>
  </div></section>;
}

export function Methodology() {
  const [i, set] = useState(0);
  return <section className="section bg-mist"><div className="wrap">
    <h2 className="h2">How we deliver</h2><p className="lead mt-4 max-w-2xl">Agile development, quality engineering, DevSecOps and continuous improvement, running as one loop.</p>
    <div className="relative mt-14"><div aria-hidden className="absolute left-0 right-0 top-[17px] hidden h-px bg-line lg:block"><motion.div className="h-px bg-brand" animate={{ width: `${((i + 0.5) / 8) * 100}%` }} /></div>
      <ol className="relative grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 lg:grid-cols-8">{methodology.map(([n], k) => <li key={n}><button onClick={() => set(k)} onMouseEnter={() => set(k)} aria-current={k === i ? "step" : undefined} className="w-full text-left"><span className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold transition-colors ${k <= i ? "border-brand bg-brand text-white" : "border-line bg-white text-muted"}`}>{k + 1}</span><span className="mt-3 block text-sm font-bold">{n}</span></button></li>)}</ol></div>
    <div aria-live="polite" className="panel mt-10 grid gap-6 p-7 sm:grid-cols-3"><div><p className="text-xs text-muted">What happens</p><p className="mt-1 font-semibold">{methodology[i][1]}</p></div><div><p className="text-xs text-muted">What you receive</p><p className="mt-1 font-semibold">{methodology[i][2]}</p></div><div><p className="text-xs text-muted">Practice in focus</p><p className="mt-1 font-semibold">{methodology[i][3]}</p></div></div>
  </div></section>;
}

export function TechPreview() {
  const keys = Object.keys(tech); const [k, set] = useState(keys[0]);
  return <section className="section"><div className="wrap grid gap-10 lg:grid-cols-12">
    <div className="lg:col-span-4"><h2 className="h2">Technology ecosystem</h2><p className="lead mt-4">We choose tools for the problem and your team's ability to own them.</p><div className="mt-6"><TLink href="/technologies">Open the technology hub</TLink></div></div>
    <div className="lg:col-span-8"><div className="flex flex-wrap gap-2">{keys.map((x) => <button key={x} className="chip" aria-pressed={x === k} onClick={() => set(x)}>{x}</button>)}</div>
      <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">{tech[k].map((t) => <li key={t} className="bg-white px-5 py-6 font-bold">{t}</li>)}{Array.from({ length: (6 - (tech[k].length % 6)) % 6 }).map((_, n) => <li key={n} aria-hidden className="hidden bg-white sm:block" />)}</ul></div>
  </div></section>;
}

export function Why() {
  return <section className="section border-t border-line"><div className="wrap grid gap-12 lg:grid-cols-12">
    <div className="lg:col-span-4"><div className="lg:sticky lg:top-28"><h2 className="h2">Why Marketryz</h2><p className="lead mt-4">Commitments about how we work, which you can hold us to.</p></div></div>
    <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">{why.map(([t, d], i) => <li key={t} className="border-t border-line py-6"><span className="text-sm font-bold text-ember">{String(i + 1).padStart(2, "0")}</span><h3 className="h3 mt-2">{t}</h3><p className="mt-1.5 text-sm text-muted">{d}</p></li>)}</ol>
  </div></section>;
}

export function Engagement() {
  const [sel, set] = useState([0, 2, 5]);
  const toggle = (i: number) => set((s) => s.includes(i) ? (s.length > 1 ? s.filter((x) => x !== i) : s) : [...s, i].slice(-3));
  const dots = (n: number) => <span role="img" aria-label={`${n} out of 5`} className="flex gap-1">{[1, 2, 3, 4, 5].map((d) => <i key={d} className={`h-2 w-5 rounded-sm ${d <= n ? "bg-brand" : "bg-line"}`} />)}</span>;
  return <section className="section bg-mist"><div className="wrap">
    <h2 className="h2">Engagement models</h2><p className="lead mt-4">Pick up to three to compare side by side.</p>
    <div className="mt-8 flex flex-wrap gap-2">{models.map((m, i) => <button key={m[0]} className="chip bg-white" aria-pressed={sel.includes(i)} onClick={() => toggle(i)}>{m[0]}</button>)}</div>
    <div className="panel relative mt-6 overflow-x-auto"><table className="w-full min-w-[40rem] table-fixed text-left text-sm"><thead><tr className="border-b border-line"><th className="w-44 p-5"><span className="sr-only">Criteria</span></th>{sel.map((i) => <th key={i} scope="col" className="p-5 text-base font-bold">{models[i][0]}</th>)}</tr></thead>
      <tbody className="divide-y divide-line">{(["Best for", "Scope", "Billing", "Flexibility", "Your management effort"] as const).map((r, k) => <tr key={r}><th scope="row" className="p-5 font-medium text-muted">{r}</th>{sel.map((i) => <td key={i} className="p-5">{k < 3 ? (models[i][k + 1] as string) : dots(models[i][k + 1] as number)}</td>)}</tr>)}</tbody></table></div>
    <div className="mt-7"><Link href="/contact" className="btn-primary">Discuss the right model <Arrow /></Link></div>
  </div></section>;
}

export function ContactSection({ form }: { form: React.ReactNode }) {
  return <section id="contact" className="section"><div className="wrap grid gap-12 lg:grid-cols-12">
    <div className="lg:col-span-5"><h2 className="h2">Tell us about your project</h2><p className="lead mt-4">Four short steps. We use your details only to respond to this enquiry.</p>
      <dl className="mt-8 space-y-4 text-sm"><div><dt className="text-muted">Email</dt><dd className="font-semibold">{contact.email || "[To be configured]"}</dd></div><div><dt className="text-muted">Phone</dt><dd className="font-semibold">{contact.phone || "[To be configured]"}</dd></div></dl>
      {contact.booking ? <a className="btn-ghost mt-8" href={contact.booking} target="_blank" rel="noreferrer">Book a consultation slot</a> : <p className="mt-8 rounded-md border border-dashed border-line p-4 text-[13px] text-muted">Online slot booking appears here once a booking link (Cal.com, Calendly or similar) is configured. Until then, choose "Video call" in the form.</p>}
    </div>
    <div className="lg:col-span-7">{form}</div>
  </div></section>;
}
