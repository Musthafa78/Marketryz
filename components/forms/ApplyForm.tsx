"use client";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicationSchema } from "@/lib/schemas";
import { departments } from "@/lib/content/site";
import { submitJson } from "@/lib/submit";
import { Field, fileProblem } from "./Fields";

export function ApplyForm({ role = "General application", department = "" }: { role?: string; department?: string }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<any>({ resolver: zodResolver(applicationSchema), defaultValues: { role, department } });
  const file = useRef<HTMLInputElement>(null), trap = useRef<HTMLInputElement>(null), started = useRef(Date.now());
  const [state, set] = useState<{ ok?: boolean; msg: string }>({ msg: "" }), [fileErr, setFileErr] = useState("");
  const submit = handleSubmit(async (d) => {
    const f = file.current?.files?.[0]; const p = !f ? "Attach your resume" : fileProblem(f); setFileErr(p); if (p) return;
    const fd = new FormData(); fd.set("payload", JSON.stringify(d)); fd.set("file", f!); fd.set("website", trap.current?.value || ""); fd.set("elapsed", String(Date.now() - started.current));
    const r = await submitJson("/api/applications", fd); set({ ok: r.ok, msg: r.ok ? `Application saved. Reference ${r.reference}.` : r.error! });
  });
  const e = (k: string) => errors[k]?.message as string | undefined;
  return <form noValidate onSubmit={submit} className="panel grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
    <input ref={trap} name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />
    <Field label="Full name" autoComplete="name" reg={register("fullName")} error={e("fullName")} /><Field label="Email" type="email" autoComplete="email" reg={register("email")} error={e("email")} />
    <Field label="Phone" type="tel" autoComplete="tel" reg={register("phone")} error={e("phone")} /><Field label="Experience" options={["Student / intern", "0–2 years", "3–5 years", "6–10 years", "10+ years"]} reg={register("experience")} error={e("experience")} />
    <Field label="Applying for" options={[...new Set([role, "General application", "Internship", "Career enquiry"])]} reg={register("role")} error={e("role")} /><Field label="Department" options={departments} reg={register("department")} error={e("department")} />
    <Field area className="sm:col-span-2" label="Message (optional)" reg={register("message")} error={e("message")} />
    <div className="sm:col-span-2"><label className="label" htmlFor="cv">Resume (PDF or Word, up to 4 MB)</label><input id="cv" ref={file} type="file" accept=".pdf,.doc,.docx" className="field" />{fileErr && <p className="mt-1 text-xs text-red-700">{fileErr}</p>}</div>
    <label className="flex gap-3 text-sm sm:col-span-2"><input type="checkbox" className="mt-1" {...register("consent")} /><span>I consent to my details and resume being stored for recruitment.{e("consent") && <span className="block text-xs text-red-700">{e("consent")}</span>}</span></label>
    <div className="sm:col-span-2"><button className="btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Apply now"}</button><p role="status" className={`mt-3 text-sm ${state.ok ? "text-green-700" : "text-red-700"}`}>{state.msg}</p></div>
  </form>;
}
