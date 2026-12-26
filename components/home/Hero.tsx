"use client";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { Arrow, Magnetic } from "@/components/ui";
import { brand, marquee } from "@/lib/content/site";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false, loading: () => <div className="skeleton h-[420px] w-full sm:h-[540px]" /> });

/* Lightweight version for phones and tablets: no WebGL, no 3D library download. */
function FlatScene() {
  const nodes: [string, number, number, string][] = [["AI systems", 180, 42, "#7C3AED"], ["Cloud infrastructure", 288, 128, "#06B6D4"], ["Software engineering", 72, 128, "#2563EB"], ["Data intelligence", 100, 262, "#0EA5E9"], ["Digital transformation", 260, 262, "#4F46E5"]];
  return <svg viewBox="0 0 360 310" className="mx-auto w-full max-w-md" role="img" aria-label={`Network connecting ${nodes.map((n) => n[0]).join(", ")}`}>
    {[0, 60, 120].map((r) => <ellipse key={r} cx="180" cy="160" rx="120" ry="44" transform={`rotate(${r} 180 160)`} fill="none" stroke="#06B6D4" strokeOpacity=".45" />)}
    {nodes.map(([l, x, y, c]) => <g key={l}><path className="flow" d={`M180 160L${x} ${y}`} stroke={c} fill="none" /><circle cx={x} cy={y} r="11" fill={c} /><text x={x} y={y + 28} textAnchor="middle" fontSize="11" fontWeight="600" fill="#101828">{l}</text></g>)}
    <circle cx="180" cy="160" r="26" fill="#1D4ED8" />
  </svg>;
}
export function Hero() {
  /* Load the 3D bundle only after the page has finished its critical work. */
  const [scene, setScene] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => { const q = matchMedia("(min-width: 1024px)"); const u = () => setWide(q.matches); u(); q.addEventListener("change", u); return () => q.removeEventListener("change", u); }, []);
  useEffect(() => { let id: number; const go = () => { id = window.setTimeout(() => setScene(true), 600); }; if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true }); return () => { window.removeEventListener("load", go); clearTimeout(id); }; }, []);
  return <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F8FF] to-white">
    <div aria-hidden className="absolute inset-0 opacity-60 [background-image:linear-gradient(#e4e7ec_1px,transparent_1px),linear-gradient(90deg,#e4e7ec_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(70%_80%_at_75%_30%,black,transparent)]" />
    <div className="wrap relative grid items-center gap-6 pb-8 pt-14 lg:grid-cols-12 lg:pt-10">
      <div className="lg:col-span-6">
        <p className="eyebrow">{brand.tagline}</p>
        <h1 className="h1 mt-5 text-navy">Building Intelligent Technology for a <span className="bg-gradient-to-r from-brand via-brand to-cyan bg-clip-text text-transparent">Better Tomorrow.</span></h1>
        <p className="lead mt-6 max-w-xl">Marketryz empowers businesses through artificial intelligence, software engineering, quality assurance, cloud technologies and transformative digital solutions.</p>
        <div className="mt-9 flex flex-wrap gap-3"><Magnetic><Link href="/solutions" className="btn-primary !px-6 !py-3.5">Explore Our Solutions <Arrow /></Link></Magnetic><Magnetic><Link href="/contact" className="btn-ghost !px-6 !py-3.5">Talk to an Expert</Link></Magnetic></div>
        <p className="mt-10 border-l-2 border-ember pl-4 text-sm text-muted">{brand.tagline2}</p>
      </div>
      <div className="lg:col-span-6">{wide ? (scene ? <HeroScene /> : <div className="h-[540px] w-full" />) : <FlatScene />}</div>
    </div>
  </section>;
}
export function Marquee() {
  return <section aria-label="Technologies we work with" className="border-y border-line py-7">
    <p className="wrap mb-4 text-[13px] text-muted">Technologies we work with. Names belong to their owners and do not imply partnership.</p>
    <div className="marquee-box overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]" tabIndex={0}>
      <div className="marquee flex w-max">{[0, 1].map((k) => <ul key={k} aria-hidden={k === 1} className="flex shrink-0">{marquee.map((m) => <li key={m} className="whitespace-nowrap px-7 text-xl font-bold tracking-tight text-navy/65">{m}</li>)}</ul>)}</div>
    </div>
  </section>;
}
