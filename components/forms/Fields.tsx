"use client";
import { useId } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
export function Field({ label, error, reg, type = "text", options, area, className, ...rest }: { label: string; error?: string; reg: UseFormRegisterReturn; type?: string; options?: string[]; area?: boolean; className?: string; placeholder?: string; autoComplete?: string }) {
  const id = useId(); const p = { id, ...reg, ...rest, className: "field", "aria-invalid": !!error, "aria-describedby": error ? `${id}e` : undefined };
  return <div className={className}><label htmlFor={id} className="label">{label}</label>
    {options ? <select {...p}><option value="">Select…</option>{options.map((o) => <option key={o}>{o}</option>)}</select> : area ? <textarea rows={5} {...p} /> : <input type={type} {...p} />}
    {error && <p id={`${id}e`} className="mt-1 text-xs text-red-700">{error}</p>}</div>;
}
export const fileProblem = (f: File) => !/\.(pdf|docx?)$/i.test(f.name) ? "Upload a PDF or Word file" : f.size > 4 * 1024 * 1024 ? "File must be 4 MB or smaller" : "";
