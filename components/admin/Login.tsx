"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LOGO } from "@/lib/logo";
export function Login() {
  const router = useRouter(); const [err, set] = useState(""), [busy, setBusy] = useState(false);
  return <main className="flex min-h-screen items-center justify-center bg-mist p-5"><form className="panel w-full max-w-sm p-8" onSubmit={async (e) => { e.preventDefault(); setBusy(true); set(""); const fd = new FormData(e.currentTarget); const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) }); const d = await r.json(); setBusy(false); if (d.ok) { router.push("/admin"); router.refresh(); } else set(d.error); }}>
    <img src={LOGO} alt="" className="mx-auto w-20" /><h1 className="mt-4 text-center text-xl font-bold">Marketryz Admin</h1>
    <label className="label mt-6">Email<input name="email" type="email" required autoComplete="username" className="field" /></label><label className="label mt-4">Password<input name="password" type="password" required autoComplete="current-password" className="field" /></label>
    <p role="alert" className="mt-3 text-sm text-red-700">{err}</p><button className="btn-primary mt-3 w-full" disabled={busy}>Sign in</button></form></main>;
}
