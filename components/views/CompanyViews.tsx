"use client";
import Link from "next/link";
import { useState } from "react";
import { brand, why, departments, staticJobs, contact, type Job } from "@/lib/content/site";
import { PageHero, Cta, Arrow, TLink } from "@/components/ui";
import { Engagement, Methodology, Why } from "@/components/home/Sections";
import { LeadForm } from "@/components/forms/LeadForm";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { LOGO } from "@/lib/logo";

const values: [string, string][] = [["Honesty", "We say what technology can and cannot do, and report problems early."], ["Craft", "We care about the details users never see."], ["Responsibility", "Security, privacy and accessibility are obligations, not extras."], ["Curiosity", "We keep learning and test ideas before we recommend them."], ["Partnership", "We measure ourselves by the client's outcome."]];
export const companyPages: Record<string, { title: string; lead: string }> = {
  about: { title: "About Marketryz", lead: brand.tagline2 }, vision: { title: "Our vision", lead: brand.vision }, mission: { title: "Our mission", lead: brand.mission },
  values: { title: "Our values", lead: "The principles behind how we make decisions." }, leadership: { title: "Leadership", lead: "How accountability works at Marketryz." },
  innovation: { title: "Innovation", lead: "How we explore new technology without betting your business on it." }, "engagement-models": { title: "Engagement models", lead: "Choose how we work together, and change it as your needs do." },
};
export function CompanyView({ slug }: { slug: string }) {
  const p = companyPages[slug]; if (!p) return null;
  const rows = (x: [string, string][]) => <section className="section"><div className="wrap">{x.map(([a, b]) => <div key={a} className="grid gap-3 border-t border-line py-7 lg:grid-cols-12"><h2 className="text-xl font-bold lg:col-span-4">{a}</h2><p className="text-lg text-muted lg:col-span-8">{b}</p></div>)}</div></section>;
  return <><PageHero crumbs={[["Company", "/company/about"], [p.title]]} title={p.title} lead={p.lead} aside={<img src={LOGO} alt="Marketryz logo" className="mx-auto hidden w-56 lg:block" />} />
    {slug === "about" && <>{rows([["What we do", "Marketryz provides IT services, software development, software testing, artificial intelligence, cloud, automation and digital transformation."], ["Who we work with", "Startups, SMEs, multinational companies, enterprises and international clients."], ["Vision", brand.vision], ["Mission", brand.mission]])}<Why /></>}
    {slug === "vision" && rows([["Intelligent", "Technology that helps people decide and act well."], ["Reliable", "Systems that behave predictably and can be verified."], ["Accessible", "Capability within reach of organisations of every size, usable by everyone."]])}
    {slug === "mission" && <>{rows(why.slice(0, 4))}<Methodology /></>}
    {slug === "values" && rows(values)}
    {slug === "leadership" && rows([["Leadership profiles", "To be published. Names and biographies will appear here once confirmed."], ["Delivery accountability", "Every engagement has a named delivery lead responsible for scope, quality and communication."], ["Quality and security oversight", "Release criteria and security practices are agreed at the start and reviewed throughout."]])}
    {slug === "innovation" && rows([["Explore", "Short, time-boxed spikes on emerging tools with a written question to answer."], ["Evaluate", "Measure accuracy, cost, security and maintainability before adoption."], ["Apply", "Move proven ideas into client work with a fallback plan."]])}
    {slug === "engagement-models" && <Engagement />}
    <Cta /></>;
}

export function CareersView({ jobs = staticJobs }: { jobs?: Job[] }) {
  const [f, set] = useState({ q: "", department: "", location: "", experience: "" });
  const list = jobs.filter((j) => `${j.title} ${j.description}`.toLowerCase().includes(f.q.toLowerCase()) && (["department", "location", "experience"] as const).every((k) => !f[k] || j[k] === f[k]));
  const sel = (k: "department" | "location" | "experience", label: string, opts: string[]) => <label className="label">{label}<select className="field" value={f[k]} onChange={(e) => set({ ...f, [k]: e.target.value })}><option value="">All</option>{opts.map((o) => <option key={o}>{o}</option>)}</select></label>;
  return <><PageHero crumbs={[["Careers"]]} title="Build intelligent technology with us" lead="Search open roles, apply for an internship or send a general application." />
    <section className="section"><div className="wrap"><div className="grid gap-3 sm:grid-cols-4"><label className="label">Search<input className="field" value={f.q} onChange={(e) => set({ ...f, q: e.target.value })} placeholder="Job title or keyword" /></label>{sel("department", "Department", departments)}{sel("location", "Location", [...new Set(jobs.map((j) => j.location))])}{sel("experience", "Experience", [...new Set(jobs.map((j) => j.experience))])}</div>
      <ul className="mt-8">{list.map((j) => <li key={j.slug} className="border-t border-line"><Link href={`/careers/${j.slug}`} className="flex flex-wrap items-center gap-4 py-5"><span className="flex-1"><span className="block text-lg font-bold">{j.title}</span><span className="text-sm text-muted">{j.department} · {j.location} · {j.experience} · {j.type}</span></span><Arrow /></Link></li>)}</ul>
      {!list.length && <div className="mt-8 rounded-lg border border-dashed border-line p-8 text-center"><p className="font-bold">{jobs.length ? "No roles match these filters." : "No openings are published right now."}</p><p className="mt-1 text-sm text-muted">Send a general or internship application and we'll keep it for suitable roles.</p></div>}
    </div></section>
    <section className="section bg-mist"><div className="wrap grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="h2">Join our talent network</h2><p className="lead mt-4">General applications, internships and career questions.</p><ul className="mt-6 flex flex-wrap gap-2">{departments.map((d) => <li key={d} className="rounded-md border border-line bg-white px-3 py-1.5 text-[13px]">{d}</li>)}</ul></div><div className="lg:col-span-8"><ApplyForm /></div></div></section></>;
}
export function JobView({ slug, jobs = staticJobs }: { slug: string; jobs?: Job[] }) {
  const j = jobs.find((x) => x.slug === slug); if (!j) return null;
  return <><PageHero crumbs={[["Careers", "/careers"], [j.title]]} title={j.title} lead={`${j.department} · ${j.location} · ${j.experience} · ${j.type}`} />
    <section className="section"><div className="wrap grid gap-10 lg:grid-cols-2"><div className="whitespace-pre-line text-lg leading-relaxed">{j.description}</div><ApplyForm role={j.title} department={j.department} /></div></section></>;
}

export function ContactView() {
  return <><PageHero crumbs={[["Contact"]]} title="Talk to an expert" lead="Request a quotation, a consultation or a demo. Tell us what you need in four short steps.">
      {contact.booking && <a className="btn-primary" href={contact.booking} target="_blank" rel="noreferrer">Book a consultation</a>}
      {contact.whatsapp && <a className="btn-ghost" href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">Message on WhatsApp</a>}
    </PageHero>
    <section className="section"><div className="wrap grid gap-12 lg:grid-cols-12"><div className="lg:col-span-4"><h2 className="h3">Contact details</h2><dl className="mt-5 space-y-4">{[["Email", contact.email], ["Phone", contact.phone], ["WhatsApp", contact.whatsapp], ["Address", contact.address]].map(([a, b]) => <div key={a}><dt className="text-sm text-muted">{a}</dt><dd className="font-semibold">{b || "[To be configured]"}</dd></div>)}</dl><div className="mt-8"><TLink href="/careers">Looking for a job?</TLink></div></div><div className="lg:col-span-8"><LeadForm /></div></div></section></>;
}

const legal: Record<string, { title: string; body: [string, string][] }> = {
  privacy: { title: "Privacy policy", body: [["What we collect", "Details you submit in enquiry, application and newsletter forms, including attachments. With your consent, anonymous page-view records."], ["Why", "To respond to you, assess applications, send updates you asked for and improve the website."], ["Sharing", "With service providers that host data or send email on our behalf. We do not sell personal data."], ["Retention", "Kept only as long as needed for the purpose or required by law. [Set retention periods.]"], ["Your rights", "You may ask to access, correct or delete your data, and withdraw consent. [Add contact and applicable laws, e.g. India's DPDP Act and GDPR.]"]] },
  terms: { title: "Terms and conditions", body: [["Use of this site", "Content is general information and not a contractual offer. Services are governed by a written agreement."], ["Intellectual property", "Site content belongs to Marketryz unless stated. Third-party names belong to their owners."], ["Demonstrations", "Interactive demonstrations are simulations using sample data."], ["Liability and law", "[Add limitation of liability, governing law and jurisdiction.]"]] },
  cookies: { title: "Cookie policy", body: [["Essential storage", "Your cookie choice is stored in your browser. The admin portal uses secure session cookies for signed-in staff."], ["Analytics", "Off by default. If allowed, page paths are recorded without cookies or personal identifiers."], ["Changing your choice", "Use Cookie preferences in the footer at any time."]] },
};
export function LegalView({ slug }: { slug: string }) {
  const p = legal[slug]; if (!p) return null;
  return <><PageHero crumbs={[[p.title]]} title={p.title} lead="Draft template. Have it reviewed by a qualified lawyer before publishing." /><article className="wrap max-w-3xl py-16">{p.body.map(([a, b]) => <section key={a} className="mb-8"><h2 className="text-xl font-bold">{a}</h2><p className="mt-2 text-muted">{b}</p></section>)}</article></>;
}
export function BrochureView() {
  return <article className="wrap max-w-3xl py-14"><img src={LOGO} alt="" className="w-24" /><h1 className="mt-6 text-4xl font-extrabold">{brand.name}</h1><p className="mt-2 text-xl font-semibold text-brand">{brand.tagline}</p><p className="lead mt-4">{brand.mission}</p>
    <h2 className="h3 mt-10">Practices</h2><p className="mt-2">Artificial intelligence, software development, quality engineering, cloud and DevOps, data and analytics, cybersecurity, digital transformation, UI/UX design, IT consulting and managed services, IoT and emerging technologies, digital marketing and web solutions.</p>
    <h2 className="h3 mt-8">Why Marketryz</h2><ul className="mt-2 list-disc pl-5">{why.map(([a]) => <li key={a}>{a}</li>)}</ul>
    <div className="no-print mt-10">{contact.brochure ? <a className="btn-primary" href={contact.brochure} download>Download brochure (PDF)</a> : <button className="btn-primary" onClick={() => window.print()}>Save as PDF / print</button>}</div></article>;
}
