"use client";
import { useEffect, useState } from "react";
export const toast = (message: string) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));
export function Toaster() {
  const [msg, set] = useState("");
  useEffect(() => { let id: number; const on = (e: Event) => { set((e as CustomEvent).detail); clearTimeout(id); id = window.setTimeout(() => set(""), 6000); }; window.addEventListener("toast", on); return () => { window.removeEventListener("toast", on); clearTimeout(id); }; }, []);
  return <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[80] flex justify-center px-4">{msg && <div className="pointer-events-auto max-w-md rounded-md bg-navy px-4 py-3 text-sm text-white shadow-xl">{msg}</div>}</div>;
}
