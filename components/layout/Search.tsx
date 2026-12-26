"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search as SearchIcon, CornerDownLeft } from "lucide-react";
import { search, index } from "@/lib/search";

export function SearchDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState(""), [sel, setSel] = useState(0), [group, setGroup] = useState("All");
  const router = useRouter();
  const found = useMemo(() => (q.trim() ? search(q, 30) : index.filter((h) => ["/services/artificial-intelligence", "/services/quality-engineering", "/solutions/intelligent-document-processing", "/contact", "/careers"].includes(h.href))), [q]);
  const hits = found.filter((h) => group === "All" || h.group === group);
  const groups = ["All", ...new Set(found.map((h) => h.group))];
  const open = () => { setQ(""); setGroup("All"); setSel(0); if (!ref.current?.open) ref.current?.showModal(); };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); open(); }
    };
    window.addEventListener("keydown", key); window.addEventListener("open-search", open);
    return () => { window.removeEventListener("keydown", key); window.removeEventListener("open-search", open); };
  }, []);
  const go = (href: string) => { ref.current?.close(); router.push(href); };
  return <dialog ref={ref} aria-label="Site search" onClick={(e) => e.target === ref.current && ref.current?.close()} className="mt-[10vh] w-[min(40rem,94vw)] rounded-lg border border-line p-0 shadow-2xl backdrop:bg-navy/40 backdrop:backdrop-blur-sm">
    <div className="flex items-center gap-3 border-b border-line px-4">
      <SearchIcon aria-hidden className="h-5 w-5 text-muted" />
      <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setSel(0); }} aria-label="Search the site" placeholder="Search services, solutions, industries, insights" className="w-full py-4 text-base outline-none"
        onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); } if (e.key === "Enter" && hits[sel]) go(hits[sel].href); }} />
      <kbd className="rounded border border-line px-1.5 text-xs text-muted">Esc</kbd>
    </div>
    <div className="flex flex-wrap gap-2 border-b border-line px-4 py-3">{groups.map((g) => <button key={g} className="chip" aria-pressed={g === group} onClick={() => { setGroup(g); setSel(0); }}>{g}</button>)}</div>
    <ul className="max-h-[50vh] overflow-auto p-2">
      {!hits.length && <li className="p-6 text-center text-sm text-muted">No results. Try a technology, service or industry.</li>}
      {hits.map((h, i) => <li key={h.href}><Link href={h.href} onClick={() => ref.current?.close()} onMouseMove={() => setSel(i)} ref={(el) => { if (i === sel) el?.scrollIntoView({ block: "nearest" }); }} className={`flex items-center gap-3 rounded-md px-3 py-2.5 ${i === sel ? "bg-mist" : ""}`}>
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{h.title}</span><span className="block truncate text-[13px] text-muted">{h.text}</span></span>
        <span className="text-xs text-muted">{h.group}</span>{i === sel && <CornerDownLeft aria-hidden className="h-4 w-4 text-brand" />}
      </Link></li>)}
    </ul>
  </dialog>;
}
