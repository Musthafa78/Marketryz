"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, FileText, Workflow, Mic, ChartColumn, Plug, ListChecks, Play, RotateCcw, Check, X } from "lucide-react";

/* Every demo below is scripted in the browser with sample data. Nothing calls a model or an API. */
function useSteps(n: number, ms = 650) {
  const [at, set] = useState(-1); const timer = useRef<number>(0);
  const run = () => { clearInterval(timer.current); set(0); let i = 0; timer.current = window.setInterval(() => { i++; set(i); if (i >= n) clearInterval(timer.current); }, ms); };
  useEffect(() => () => clearInterval(timer.current), []);
  return { at, run, done: at >= n, running: at >= 0 && at < n, reset: () => { clearInterval(timer.current); set(-1); } };
}
const Run = ({ s, label }: { s: ReturnType<typeof useSteps>; label: string }) => <button className="btn-primary !py-2" onClick={s.run} disabled={s.running}>{s.done ? <RotateCcw className="h-4 w-4" /> : <Play className="h-4 w-4" />}{s.running ? "Running…" : label}</button>;
const bubble = "max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm";

function Chat() {
  const qa: [string, string, string][] = [["What is your return window?", "Unused items can be returned within 30 days with the order number.", "Sample policy, section 4"], ["Can I change my delivery address?", "Yes, until the order is marked dispatched. I can raise the change for you.", "Sample policy, section 2"], ["My invoice amount looks wrong.", "I'm passing this to a billing agent with your order details attached.", "Escalation rule: billing dispute"]];
  const [log, set] = useState<number[]>([]);
  return <div><div className="min-h-[14rem] space-y-3">{!log.length && <p className="text-sm text-muted">Pick a customer question.</p>}{log.map((i, k) => <div key={k} className="space-y-2"><div className="flex justify-end"><p className={`${bubble} bg-brand text-white`}>{qa[i][0]}</p></div><div className={`${bubble} bg-mist`}>{qa[i][1]}<p className="mt-1 text-xs text-muted">Source: {qa[i][2]}</p></div></div>)}</div>
    <div className="mt-4 flex flex-wrap gap-2">{qa.map(([q], i) => <button key={q} className="chip" onClick={() => set((l) => [...l, i].slice(-2))}>{q}</button>)}</div></div>;
}
function Docs() {
  const s = useSteps(5, 450); const f = [["Supplier", "Northwind Sample Traders", "99%"], ["Invoice no.", "INV-SAMPLE-0042", "98%"], ["Date", "12 Dec 2026", "97%"], ["Total", "₹ 48,380.00", "96%"], ["PO number", "PO-7?19", "61%"]];
  return <div className="grid gap-5 sm:grid-cols-2"><div className="rounded-md border border-line bg-white p-4 font-mono text-xs leading-6"><p className="font-bold">TAX INVOICE (sample)</p><p>Northwind Sample Traders</p><p>No: INV-SAMPLE-0042</p><p>Date: 12/12/2026</p><p className="border-y border-dashed border-line py-2">Sensor kit ×4 ........ 41,000<br />GST 18% ............... 7,380</p><p>TOTAL ............. 48,380</p><p className="italic text-muted">PO: 7?19 (smudged)</p></div>
    <div><Run s={s} label="Extract fields" /><ul className="mt-4 divide-y divide-line text-sm">{f.slice(0, Math.max(0, s.at)).map(([k, v, c]) => <li key={k} className="flex justify-between gap-3 py-2"><span className="text-muted">{k}</span><span className="text-right font-semibold">{v} <span className={parseInt(c) < 80 ? "text-ember" : "text-green-700"}>{c}</span></span></li>)}</ul>{s.done && <p className="mt-3 rounded-md bg-amber-50 p-3 text-[13px]">1 field below threshold. Sent to a person for review.</p>}</div></div>;
}
function Flow() {
  const s = useSteps(5); const st = ["Request received", "Data validated", "Manager approval", "ERP record created", "Requester notified"];
  return <div><Run s={s} label="Run purchase request" /><ol className="mt-6 space-y-2">{st.map((x, i) => <li key={x} className={`flex items-center gap-3 rounded-md border px-4 py-3 text-sm font-semibold transition-colors ${s.at > i ? "border-green-600/40 bg-green-50" : s.at === i ? "border-brand bg-brand/5" : "border-line"}`}><span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px]">{s.at > i ? <Check className="h-3 w-3" /> : i + 1}</span>{x}{i === 2 && <span className="ml-auto text-xs font-normal text-muted">human step</span>}</li>)}</ol></div>;
}
function Voice() {
  const s = useSteps(4, 1300); const lines: [string, string][] = [["Caller", "I need to move my appointment."], ["Assistant", "Sure. I have Tuesday 10:30 or Wednesday 4:00 free."], ["Caller", "Wednesday, please."], ["Assistant", "Done. You're booked for Wednesday at 4:00."]];
  const speak = () => { s.run(); };
  return <div><div className="flex h-24 items-center justify-center gap-1 rounded-md bg-navy" aria-hidden>{Array.from({ length: 36 }).map((_, i) => <span key={i} className="w-1 rounded-full bg-cyan transition-[height] duration-300" style={{ height: s.running ? `${12 + Math.abs(Math.sin(i * 1.7 + s.at * 2.3)) * 56}px` : "6px" }} />)}</div>
    <div className="mt-4"><Run s={{ ...s, run: speak }} label="Play sample call" /><span className="ml-3 text-xs text-muted">Silent transcript; no microphone used.</span></div><ul className="mt-4 space-y-2 text-sm">{lines.slice(0, Math.max(0, s.at)).map(([w, t], i) => <li key={i}><b>{w}:</b> {t}</li>)}</ul></div>;
}
function Analytics() {
  const data: Record<string, number[]> = { North: [42, 48, 45, 58, 63, 71], South: [55, 52, 60, 58, 66, 64], West: [30, 39, 44, 49, 47, 61] };
  const [r, set] = useState("North"); const d = data[r]; const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return <div><div className="flex gap-2">{Object.keys(data).map((k) => <button key={k} className="chip" aria-pressed={k === r} onClick={() => set(k)}>{k}</button>)}</div>
    <div className="mt-4 grid grid-cols-3 gap-3 text-sm">{[["Orders (Dec)", d[5]], ["6-month total", d.reduce((a, b) => a + b)], ["Change since Jul", `${Math.round((d[5] / d[0] - 1) * 100)}%`]].map(([a, b]) => <div key={a} className="rounded-md bg-mist p-3"><p className="text-xs text-muted">{a}</p><p className="text-xl font-bold">{b}</p></div>)}</div>
    <div className="mt-5 flex h-44 items-end gap-3" role="img" aria-label={`Sample monthly orders for ${r}: ${d.join(", ")}`}>{d.map((v, i) => <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1"><span className="text-xs font-semibold">{v}</span><div className={`w-full rounded-t-sm transition-[height] duration-500 ${i === 5 ? "bg-brand" : "bg-brand/30"}`} style={{ height: `${(v / 75) * 80}%` }} /><span className="text-xs text-muted">{months[i]}</span></div>)}</div></div>;
}
function ApiTest() {
  const s = useSteps(4, 550); const t: [string, string, boolean, string][] = [["GET /orders/1001", "200 and schema matches", true, "142 ms"], ["POST /orders (empty body)", "400 with field errors", true, "88 ms"], ["GET /orders/1001 (no token)", "401", true, "51 ms"], ["GET /orders/2002 (other user)", "expected 403, got 200", false, "97 ms"]];
  return <div><Run s={s} label="Run sample suite" /><ul className="mt-4 space-y-2 font-mono text-xs">{t.slice(0, Math.max(0, s.at)).map(([a, b, ok, ms]) => <li key={a} className="flex flex-wrap items-center gap-2 rounded-md border border-line p-3">{ok ? <Check className="h-4 w-4 text-green-700" /> : <X className="h-4 w-4 text-red-600" />}<b>{a}</b><span className="text-muted">{b}</span><span className="ml-auto text-muted">{ms}</span></li>)}</ul>{s.done && <p className="mt-3 text-sm">3 passed, 1 failed. The failure is an authorisation defect: one user can read another's order.</p>}</div>;
}
function Cases() {
  const opts: Record<string, string[][]> = {
    "Password reset": [["Positive", "Reset with a registered email", "Link is sent and works once"], ["Negative", "Unregistered email", "Same neutral message, no account disclosure"], ["Boundary", "Link opened at expiry time", "Rejected with option to resend"], ["Security", "Twenty requests in a minute", "Rate limit applies"]],
    "Checkout coupon": [["Positive", "Valid coupon on eligible cart", "Discount applied once"], ["Negative", "Expired coupon", "Clear error, total unchanged"], ["Boundary", "Cart exactly at minimum value", "Coupon accepted"], ["Security", "Replay single-use code", "Rejected"]],
  };
  const [f, set] = useState("Password reset"); const s = useSteps(4, 350);
  return <div><div className="flex flex-wrap items-center gap-2">{Object.keys(opts).map((k) => <button key={k} className="chip" aria-pressed={k === f} onClick={() => { set(k); s.reset(); }}>{k}</button>)}<span className="ml-auto"><Run s={s} label="Generate test cases" /></span></div>
    <ul className="mt-4 divide-y divide-line text-sm">{opts[f].slice(0, Math.max(0, s.at)).map(([a, b, c]) => <li key={b} className="grid gap-1 py-3 sm:grid-cols-[6rem_1fr_1fr] sm:gap-3"><b className="text-brand">{a}</b><span>{b}</span><span className="text-muted">{c}</span></li>)}</ul></div>;
}
const demos = [["AI chatbot", Bot, Chat], ["Document intelligence", FileText, Docs], ["Workflow automation", Workflow, Flow], ["Voice assistant", Mic, Voice], ["Analytics dashboard", ChartColumn, Analytics], ["API testing", Plug, ApiTest], ["AI test cases", ListChecks, Cases]] as const;
export function Experience() {
  const [i, set] = useState(0); const [name, , Demo] = demos[i];
  return <section id="experience" className="section bg-navy text-white"><div className="wrap">
    <h2 className="h2 max-w-3xl">Experience the Power of Intelligent Technology</h2><p className="mt-4 max-w-2xl text-lg text-white/70">Try seven interactive walkthroughs of the kind of systems we build.</p>
    <div className="mt-10 grid gap-4 lg:grid-cols-12">
      <div role="tablist" aria-label="Demonstrations" className="flex gap-2 overflow-x-auto lg:col-span-3 lg:flex-col">{demos.map(([n, I], k) => <button key={n} role="tab" aria-selected={k === i} onClick={() => set(k)} className={`flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 text-left text-sm font-semibold ${k === i ? "border-cyan bg-white/10" : "border-white/10 text-white/70 hover:border-white/40"}`}><I aria-hidden className="h-4 w-4" />{n}</button>)}</div>
      <div role="tabpanel" aria-label={name} className="min-w-0 rounded-lg bg-white p-5 text-ink sm:p-7 lg:col-span-9"><div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4"><h3 className="h3">{name}</h3><span className="rounded border border-amber-400 bg-amber-50 px-2 py-1 text-xs font-semibold text-amber-800">Simulated demo · sample data</span></div><div key={i} className="min-h-[21rem]"><Demo /></div></div>
    </div>
  </div></section>;
}
