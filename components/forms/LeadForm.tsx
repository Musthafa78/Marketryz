"use client";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck } from "lucide-react";
import { leadSchema, type Lead } from "@/lib/schemas";
import { categories } from "@/lib/content/services";
import { submitJson } from "@/lib/submit";
import { toast } from "@/components/layout/Toast";
import { Field, fileProblem } from "./Fields";

const steps: { title: string; fields: (keyof Lead)[] }[] = [
  { title: "About you", fields: ["fullName", "email", "phone"] }, { title: "Company", fields: ["company", "country", "service"] },
  { title: "Project", fields: ["description", "budget", "timeline"] }, { title: "Confirm", fields: ["contactMethod", "consent"] },
];
export function LeadForm({ subject }: { subject?: string }) {
  const [step, setStep] = useState(0), [file, setFile] = useState<File | null>(null), [fileErr, setFileErr] = useState(""), [error, setError] = useState(""), [done, setDone] = useState("");
  const trap = useRef<HTMLInputElement>(null), started = useRef(Date.now());
  const { register, handleSubmit, trigger, reset, formState: { errors, isSubmitting } } = useForm<Lead>({ resolver: zodResolver(leadSchema), defaultValues: { service: subject || "", contactMethod: "Email" } as any });
  const next = async () => { if (await trigger(steps[step].fields)) setStep(step + 1); };
  const submit = handleSubmit(async (data) => {
    setError(""); const fd = new FormData();
    fd.set("payload", JSON.stringify(data)); fd.set("website", trap.current?.value || ""); fd.set("elapsed", String(Date.now() - started.current)); if (file) fd.set("file", file);
    const r = await submitJson("/api/leads", fd);
    if (r.ok) { setDone(r.reference || "received"); toast("Enquiry received"); } else { setError(r.error!); toast("Your enquiry was not sent"); }
  });
  if (done) return <div className="panel p-10 text-center"><CircleCheck className="mx-auto h-10 w-10 text-green-600" /><h3 className="mt-4 text-2xl font-bold">Thank you. Your enquiry is saved.</h3><p className="mt-2 text-muted">Reference: {done}. The team will reply using your preferred contact method.</p><button className="btn-ghost mt-6" onClick={() => { reset(); setStep(0); setFile(null); setDone(""); }}>Send another</button></div>;
  const e = (k: keyof Lead) => errors[k]?.message as string | undefined;
  const services = subject && !categories.some((c) => c.title === subject) ? [subject, ...categories.map((c) => c.title), "Not sure yet"] : [...categories.map((c) => c.title), "Not sure yet"];
  return <form noValidate onSubmit={(ev) => { ev.preventDefault(); step < 3 ? next() : submit(); }} className="panel p-6 sm:p-8">
    <ol className="flex gap-2" aria-label="Progress">{steps.map((s, i) => <li key={s.title} className="flex-1" aria-current={i === step ? "step" : undefined}><div className={`h-1 rounded ${i <= step ? "bg-brand" : "bg-line"}`} /><p className={`mt-2 text-xs font-semibold ${i === step ? "text-ink" : "text-muted"}`}>{s.title}</p></li>)}</ol>
    <input ref={trap} name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
    <div className="mt-7 grid gap-5 sm:grid-cols-2">
      {step === 0 && <><Field className="sm:col-span-2" label="Full name" autoComplete="name" reg={register("fullName")} error={e("fullName")} /><Field label="Business email" type="email" autoComplete="email" reg={register("email")} error={e("email")} /><Field label="Phone number" type="tel" autoComplete="tel" reg={register("phone")} error={e("phone")} /></>}
      {step === 1 && <><Field label="Company name" autoComplete="organization" reg={register("company")} error={e("company")} /><Field label="Country" autoComplete="country-name" reg={register("country")} error={e("country")} /><Field className="sm:col-span-2" label="Required service" options={services} reg={register("service")} error={e("service")} /></>}
      {step === 2 && <><Field area className="sm:col-span-2" label="Project description" placeholder="What are you trying to achieve, and what exists today?" reg={register("description")} error={e("description")} />
        <Field label="Estimated budget" options={["Under ₹5 lakh / $6k", "₹5–25 lakh / $6k–30k", "₹25 lakh–1 crore / $30k–120k", "Above ₹1 crore / $120k", "Not decided"]} reg={register("budget")} error={e("budget")} /><Field label="Expected timeline" options={["Immediately", "Within 1–3 months", "3–6 months", "6 months or later", "Exploring"]} reg={register("timeline")} error={e("timeline")} /></>}
      {step === 3 && <><Field className="sm:col-span-2" label="Preferred contact method" options={["Email", "Phone", "WhatsApp", "Video call"]} reg={register("contactMethod")} error={e("contactMethod")} />
        <div className="sm:col-span-2"><label className="label" htmlFor="att">Attachment (optional, PDF or Word, up to 4 MB)</label><input id="att" type="file" accept=".pdf,.doc,.docx" className="field" onChange={(ev) => { const f = ev.target.files?.[0] || null; const p = f ? fileProblem(f) : ""; setFileErr(p); setFile(p ? null : f); }} />{fileErr && <p className="mt-1 text-xs text-red-700">{fileErr}</p>}{file && <p className="mt-1 text-xs text-muted">Attached: {file.name}</p>}</div>
        <label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" className="mt-1" {...register("consent")} /><span>I consent to Marketryz storing these details to respond to my enquiry, as described in the privacy policy.{e("consent") && <span className="block text-xs text-red-700">{e("consent")}</span>}</span></label></>}
    </div>
    {error && <p role="alert" className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    <div className="mt-7 flex justify-between gap-3"><button type="button" className="btn-ghost" onClick={() => setStep(step - 1)} disabled={!step}>Back</button><button className="btn-primary" disabled={isSubmitting}>{step < 3 ? "Continue" : isSubmitting ? "Sending…" : "Submit enquiry"}</button></div>
  </form>;
}
