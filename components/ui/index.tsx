"use client";
import Link from "next/link";
import * as Icons from "lucide-react";
import { motion, useReducedMotion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

const set = { BrainCircuit: Icons.BrainCircuit, CodeXml: Icons.CodeXml, ShieldCheck: Icons.ShieldCheck, CloudCog: Icons.CloudCog, ChartNoAxesCombined: Icons.ChartNoAxesCombined, LockKeyhole: Icons.LockKeyhole, Workflow: Icons.Workflow, PenTool: Icons.PenTool, Handshake: Icons.Handshake, Cpu: Icons.Cpu, Megaphone: Icons.Megaphone, Headset: Icons.Headset, PhoneCall: Icons.PhoneCall, ScanText: Icons.ScanText, BookOpenText: Icons.BookOpenText, UsersRound: Icons.UsersRound, TrendingUp: Icons.TrendingUp, MessagesSquare: Icons.MessagesSquare, Blocks: Icons.Blocks, Contact: Icons.Contact, ChartColumn: Icons.ChartColumn, FlaskConical: Icons.FlaskConical, ShoppingBag: Icons.ShoppingBag, GraduationCap: Icons.GraduationCap, Boxes: Icons.Boxes, Hospital: Icons.Hospital, Truck: Icons.Truck, Fingerprint: Icons.Fingerprint, Gauge: Icons.Gauge, Landmark: Icons.Landmark, Umbrella: Icons.Umbrella, HeartPulse: Icons.HeartPulse, Factory: Icons.Factory, Car: Icons.Car, Plane: Icons.Plane, RadioTower: Icons.RadioTower, Building2: Icons.Building2, Zap: Icons.Zap, Luggage: Icons.Luggage, Vote: Icons.Vote, AppWindow: Icons.AppWindow, Clapperboard: Icons.Clapperboard };
export function Icon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const C = set[name as keyof typeof set] ?? Icons.Circle;
  return <C aria-hidden className={className} strokeWidth={1.6} />;
}
export const Arrow = () => <Icons.ArrowRight aria-hidden className="h-4 w-4" />;
export const TLink = ({ href, children }: { href: string; children: React.ReactNode }) => <Link href={href} className="tlink">{children}<Arrow /></Link>;

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const still = useReducedMotion();
  return <motion.div className={className} initial={still ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>;
}
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 }), y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const still = useReducedMotion();
  return <motion.span ref={ref} style={{ x, y, display: "inline-flex" }}
    onPointerMove={(e) => { if (still || e.pointerType !== "mouse") return; const r = ref.current!.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * 0.18); y.set((e.clientY - r.top - r.height / 2) * 0.3); }}
    onPointerLeave={() => { x.set(0); y.set(0); }}>{children}</motion.span>;
}
export function Crumbs({ items }: { items: [string, string?][] }) {
  return <nav aria-label="Breadcrumb" className="text-[13px] text-muted"><ol className="flex flex-wrap items-center gap-2">
    <li><Link href="/" className="hover:text-ink">Home</Link></li>
    {items.map(([l, h]) => <li key={l} className="flex items-center gap-2"><span aria-hidden>/</span>{h ? <Link href={h} className="hover:text-ink">{l}</Link> : <span aria-current="page" className="text-ink">{l}</span>}</li>)}
  </ol></nav>;
}
export function PageHero({ crumbs, title, lead, children, aside }: { crumbs: [string, string?][]; title: string; lead: string; children?: React.ReactNode; aside?: React.ReactNode }) {
  return <section className="relative overflow-hidden border-b border-line bg-mist">
    <div aria-hidden className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-cyan/15 via-brand/10 to-ai/10 blur-3xl" />
    <div className="wrap relative grid gap-10 pb-16 pt-8 lg:grid-cols-12 lg:pb-20">
      <div className="lg:col-span-8"><Crumbs items={crumbs} />
        <h1 className="mt-8 text-4xl font-extrabold leading-[1.08] tracking-[-0.032em] sm:text-[3.4rem]">{title}</h1>
        <p className="lead mt-5 max-w-2xl">{lead}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {aside && <div className="self-end lg:col-span-4">{aside}</div>}
    </div>
  </section>;
}
export function Cta({ title = "Let's talk about what you're building.", text = "Share your goals and constraints. We'll respond with questions, options and a sensible first step." }) {
  return <section className="bg-navy text-white"><div className="wrap grid items-center gap-8 py-16 lg:grid-cols-12">
    <div className="lg:col-span-8"><h2 className="h2">{title}</h2><p className="mt-4 max-w-xl text-white/70">{text}</p></div>
    <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"><Link href="/contact" className="btn bg-white text-navy hover:bg-cyan">Talk to an Expert <Arrow /></Link><Link href="/services" className="btn border border-white/25 text-white hover:border-white">Explore Our Services</Link></div>
  </div></section>;
}
export function Faq({ items }: { items: [string, string][] }) {
  return <div className="divide-y divide-line border-y border-line">{items.map(([q, a]) => <details key={q} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{q}<Icons.Plus aria-hidden className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" /></summary><p className="mt-3 max-w-2xl text-muted">{a}</p></details>)}</div>;
}
