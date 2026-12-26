"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, X, Send, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { knowledgeAssistant, type Reply } from "@/lib/assistant";
import { contact } from "@/lib/content/site";
import { LOGO_SM } from "@/lib/logo";

export function Assistant() {
  const [open, setOpen] = useState(false), [input, setInput] = useState("");
  const [log, setLog] = useState<(Reply & { me?: boolean })[]>([{ text: "Hi, I'm Marketryz Assistant. I search this website's knowledge base to point you to services, solutions and the right form." }]);
  const end = useRef<HTMLDivElement>(null); const path = usePathname();
  useEffect(() => { end.current?.scrollIntoView({ block: "nearest" }); }, [log, open]);
  useEffect(() => { if (window.innerWidth < 640) setOpen(false); }, [path]);
  const send = async (m: string) => { if (!m.trim()) return; setInput(""); setLog((l) => [...l, { text: m, me: true }]); const r = await knowledgeAssistant(m); setLog((l) => [...l, r]); };
  return <div className="no-print fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3">
    <AnimatePresence>{open && <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} aria-label="Marketryz Assistant" onKeyDown={(e) => e.key === "Escape" && setOpen(false)} className="flex h-[min(33rem,70vh)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-lg border border-line bg-white shadow-2xl">
      <header className="flex items-center gap-2.5 border-b border-line px-4 py-3"><img src={LOGO_SM} alt="" className="h-8 w-8" /><div><p className="text-sm font-bold">Marketryz Assistant</p><p className="text-[11px] text-muted">Knowledge-based guide, not a live AI model</p></div><button className="ml-auto p-1" aria-label="Close assistant" onClick={() => setOpen(false)}><X className="h-4 w-4" /></button></header>
      <div className="flex-1 space-y-3 overflow-auto bg-mist p-3" role="log">{log.map((m, i) => <div key={i} className={m.me ? "flex justify-end" : ""}><div className={`max-w-[88%] rounded-lg px-3 py-2 text-[13.5px] ${m.me ? "bg-brand text-white" : "border border-line bg-white"}`}>{m.text}{m.links && <div className="mt-2 flex flex-col items-start gap-1">{m.links.map((l) => <Link key={l.href} href={l.href} className="font-semibold text-brand underline underline-offset-2">{l.label}</Link>)}</div>}</div></div>)}<div ref={end} /></div>
      <div className="flex flex-wrap gap-1.5 px-3 pt-2">{["Find a service", "Automate documents", "Request a quote", "Book a consultation"].map((s) => <button key={s} className="chip !px-2 !py-1 !text-xs" onClick={() => s === "Find a service" ? setLog((l) => [...l, { text: s, me: true }, { text: "Tell me the problem in a few words, or browse all categories.", links: [{ label: "All services", href: "/services" }] }]) : send(s)}>{s}</button>)}</div>
      <form className="flex gap-2 p-3" onSubmit={(e) => { e.preventDefault(); send(input); }}><input aria-label="Message Marketryz Assistant" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about services or solutions" className="field !mt-0" /><button className="btn-primary !px-3" aria-label="Send"><Send className="h-4 w-4" /></button></form>
    </motion.section>}</AnimatePresence>
    <div className="flex items-center gap-2">
      {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="rounded-full border border-line bg-white p-3 shadow-lg"><MessageCircle className="h-5 w-5 text-green-600" /></a>}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold shadow-lg hover:border-brand"><img src={LOGO_SM} alt="" className="h-9 w-9" />Marketryz Assistant</button>
    </div>
  </div>;
}

export function BackToTop() {
  const [show, set] = useState(false);
  useEffect(() => { const s = () => set(window.scrollY > 700); addEventListener("scroll", s, { passive: true }); return () => removeEventListener("scroll", s); }, []);
  return show ? <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })} className="no-print fixed bottom-4 left-4 z-40 rounded-md border border-line bg-white p-2.5 shadow-lg hover:border-ink"><ArrowUp className="h-4 w-4" /></button> : null;
}

const KEY = "marketryz-consent";
export const readConsent = (): { analytics: boolean } | null => { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; } };
export function Cookies() {
  const [open, set] = useState(false), [analytics, setA] = useState(false); const path = usePathname();
  useEffect(() => { const c = readConsent(); if (!c) set(true); else setA(c.analytics); const o = () => set(true); addEventListener("cookie-prefs", o); return () => removeEventListener("cookie-prefs", o); }, []);
  useEffect(() => { if (readConsent()?.analytics && !(window as any).__PREVIEW__) fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }), keepalive: true }).catch(() => {}); }, [path]);
  const save = (a: boolean) => { try { localStorage.setItem(KEY, JSON.stringify({ analytics: a })); } catch {} setA(a); set(false); };
  return open ? <div role="dialog" aria-label="Cookie preferences" className="no-print fixed bottom-20 left-4 right-4 z-[55] rounded-lg border border-line bg-white p-5 shadow-2xl sm:bottom-4 sm:right-auto sm:max-w-md">
    <p className="font-bold">Your privacy choices</p><p className="mt-1.5 text-[13px] text-muted">Essential storage keeps the site working. Anonymous page analytics is optional and off unless you allow it. <Link href="/legal/cookies" className="underline">Cookie policy</Link></p>
    <label className="mt-3 flex items-center gap-2 text-[13px]"><input type="checkbox" checked={analytics} onChange={(e) => setA(e.target.checked)} />Allow anonymous analytics</label>
    <div className="mt-4 flex flex-wrap gap-2"><button className="btn-primary !py-2" onClick={() => save(true)}>Accept all</button><button className="btn-ghost !py-2" onClick={() => save(false)}>Essential only</button><button className="btn-ghost !py-2" onClick={() => save(analytics)}>Save choice</button></div>
  </div> : null;
}
