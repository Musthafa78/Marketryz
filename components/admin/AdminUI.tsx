"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { resources, type Resource, type Role } from "@/lib/admin";
import { LOGO_SM } from "@/lib/logo";

type Row = Record<string, any>;
const pretty = (k: string) => k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
const show = (k: string, v: any) => v === null || v === undefined || v === "" ? "—" : typeof v === "boolean" ? (v ? "Yes" : "No") : k === "created_at" ? new Date(v).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : String(v);

export function AdminShell({ user, demo, children }: { user: { email: string; role: Role }; demo?: boolean; children: React.ReactNode }) {
  const path = usePathname(); const router = useRouter();
  const visible = resources.filter((r) => r.read.includes(user.role));
  const groups = [...new Set(visible.map((r) => r.group))];
  const item = (href: string, label: string) => <Link key={href} href={href} className={`block whitespace-nowrap rounded-md px-3 py-1.5 text-sm ${path === href ? "bg-white/15 font-semibold text-white" : "text-white/70 hover:text-white"}`}>{label}</Link>;
  return <div className="min-h-screen bg-mist lg:flex">
    <aside className="bg-navy p-4 text-white lg:w-60 lg:shrink-0"><div className="flex items-center gap-2"><img src={LOGO_SM} alt="" className="h-8 w-8" /><b className="tracking-wide">Marketryz Admin</b><Link href="/" className="ml-auto text-xs text-white/60 underline">Website</Link></div>
      <nav aria-label="Admin" className="mt-5 flex gap-1 overflow-x-auto lg:block">{item("/admin", "Overview")}{groups.map((g) => <div key={g} className="contents lg:block"><p className="mt-4 hidden px-3 pb-1 text-xs text-white/40 lg:block">{g}</p>{visible.filter((r) => r.group === g).map((r) => item(`/admin/${r.key}`, r.label))}</div>)}</nav></aside>
    <div className="min-w-0 flex-1">{demo && <p className="bg-ember px-5 py-2 text-center text-sm font-semibold text-white">Admin design preview with invented sample records. Nothing here is real or saved.</p>}
      <header className="flex items-center justify-end gap-4 border-b border-line bg-white px-6 py-3 text-sm"><span className="text-muted">{user.email} · {user.role}</span>{!demo && <button className="font-semibold" onClick={async () => { await fetch("/api/admin/logout", { method: "POST" }); router.push("/admin/login"); }}>Sign out</button>}</header>
      <main className="p-5 lg:p-8">{children}</main></div>
  </div>;
}

export function Overview({ stats, leads, views, byService }: { stats: [string, number][]; leads: Row[]; views: [string, number][]; byService: [string, number][] }) {
  const bars = (title: string, data: [string, number][]) => { const max = Math.max(1, ...data.map((d) => d[1])); return <section className="panel p-5"><h2 className="font-bold">{title}</h2>{!data.length && <p className="mt-4 text-sm text-muted">No data yet.</p>}<ul className="mt-4 space-y-3">{data.map(([k, v]) => <li key={k} className="text-sm"><div className="flex justify-between gap-3"><span className="truncate">{k}</span><b>{v}</b></div><div className="mt-1 h-2 rounded bg-mist"><div className="h-2 rounded bg-brand" style={{ width: `${(v / max) * 100}%` }} /></div></li>)}</ul></section>; };
  return <><h1 className="text-2xl font-bold">Overview</h1>
    <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([k, v]) => <div key={k} className="panel p-5"><p className="text-sm text-muted">{k}</p><p className="mt-1 text-3xl font-extrabold">{v}</p></div>)}</div>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">{bars("Leads by service", byService)}{bars("Page views by path (consented visitors)", views)}</div>
    <section className="panel mt-4 overflow-x-auto p-5"><h2 className="font-bold">Latest leads</h2><table className="mt-3 w-full text-left text-sm"><tbody className="divide-y divide-line">{leads.map((l) => <tr key={l.id}><td className="py-2.5 font-semibold">{l.full_name}</td><td>{l.company}</td><td>{l.service}</td><td className="text-muted">{show("created_at", l.created_at)}</td></tr>)}</tbody></table>{!leads.length && <p className="mt-3 text-sm text-muted">No leads yet.</p>}</section></>;
}

export function ResourceTable({ resource: r, rows, role, demo }: { resource: Resource; rows: Row[]; role: Role; demo?: boolean }) {
  const router = useRouter(); const [q, setQ] = useState(""), [filter, setF] = useState(""), [edit, setEdit] = useState<Row | null>(null), [msg, setMsg] = useState("");
  const canWrite = r.write.includes(role);
  const list = rows.filter((x) => (!filter || x[r.filter!] === filter) && (!q || Object.values(x).join(" ").toLowerCase().includes(q.toLowerCase())));
  const call = async (method: string, body?: Row, id?: string) => {
    if (demo) { setMsg("Preview only: changes are not saved."); return setEdit(null); }
    const res = await fetch(`/api/admin/data/${r.key}${id ? `?id=${id}` : ""}`, { method, headers: { "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
    const d = await res.json(); setMsg(d.ok ? "Saved" : d.error); if (d.ok) { setEdit(null); router.refresh(); }
  };
  return <><div className="flex flex-wrap items-center gap-3"><h1 className="mr-auto text-2xl font-bold">{r.label}</h1>
      {!demo && <><a className="btn-ghost !py-2" href={`/api/admin/export/${r.key}?format=csv`}>Export CSV</a><a className="btn-ghost !py-2" href={`/api/admin/export/${r.key}?format=xlsx`}>Export Excel</a></>}
      {r.key === "media" && canWrite && <label className="btn-primary cursor-pointer !py-2">Upload<input type="file" className="sr-only" accept=".png,.jpg,.jpeg,.webp,.pdf" onChange={async (e) => { const f = e.target.files?.[0]; if (!f || demo) return; const fd = new FormData(); fd.set("file", f); const d = await (await fetch("/api/admin/media", { method: "POST", body: fd })).json(); setMsg(d.ok ? "Uploaded" : d.error); router.refresh(); }} /></label>}
      {r.create && canWrite && <button className="btn-primary !py-2" onClick={() => setEdit({})}>New</button>}</div>
    <div className="mt-5 flex flex-wrap gap-3"><input aria-label="Search records" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="field !mt-0 max-w-xs" />{r.filter && <select aria-label={`Filter by ${r.filter}`} value={filter} onChange={(e) => setF(e.target.value)} className="field !mt-0 w-auto"><option value="">All {pretty(r.filter).toLowerCase()}</option>{[...new Set(rows.map((x) => x[r.filter!]).filter(Boolean))].map((v) => <option key={v}>{v}</option>)}</select>}</div>
    <p role="status" className="mt-3 text-sm text-muted">{msg || `${list.length} record${list.length === 1 ? "" : "s"}`}</p>
    <div className="panel relative mt-2 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-line bg-white"><tr>{r.columns.map((c) => <th key={c} className="px-4 py-3 font-semibold">{pretty(c)}</th>)}<th className="px-4"><span className="sr-only">Actions</span></th></tr></thead>
      <tbody className="divide-y divide-line">{list.map((x) => <tr key={x.id} className="hover:bg-mist">{r.columns.map((c) => <td key={c} className="max-w-xs truncate px-4 py-3">{show(c, x[c])}</td>)}<td className="whitespace-nowrap px-4 py-2 text-right">
        {x.file_path && !demo && <a className="mr-3 font-semibold text-brand" href={`/api/admin/file?resource=${r.key}&id=${x.id}`}>File</a>}
        {canWrite && <button className="mr-3 font-semibold text-brand" onClick={() => setEdit(x)}>Edit</button>}
        {canWrite && r.remove && <button className="font-semibold text-red-700" onClick={() => confirm("Delete this record permanently?") && call("DELETE", undefined, x.id)}>Delete</button>}</td></tr>)}</tbody></table>{!list.length && <p className="p-6 text-center text-sm text-muted">No records.</p>}</div>
    {edit && <div className="fixed inset-0 z-50 flex justify-end bg-navy/40" onClick={() => setEdit(null)}><form role="dialog" aria-label="Edit record" onClick={(e) => e.stopPropagation()} className="h-full w-full max-w-lg overflow-auto bg-white p-6" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); const body: Row = {}; r.fields.forEach((f) => (body[f.key] = f.type === "bool" ? fd.has(f.key) : fd.get(f.key))); if (edit.id) body.id = edit.id; call(edit.id ? "PATCH" : "POST", body); }}>
      <h2 className="text-xl font-bold">{edit.id ? "Edit" : "New"} record</h2>
      {edit.id && r.key === "leads" && <p className="mt-3 rounded-md bg-mist p-3 text-sm">{edit.email} · {edit.phone}<br />{edit.description}</p>}
      {r.fields.map((f) => <label key={f.key} className="label mt-4">{f.label}{f.type === "area" ? <textarea name={f.key} rows={4} defaultValue={edit[f.key] ?? ""} className="field" required={f.required} /> : f.type === "select" ? <select name={f.key} defaultValue={edit[f.key] ?? f.options![0]} className="field">{f.options!.map((o) => <option key={o}>{o}</option>)}</select> : f.type === "bool" ? <input type="checkbox" name={f.key} defaultChecked={!!edit[f.key]} className="ml-2" /> : <input name={f.key} defaultValue={edit[f.key] ?? ""} className="field" required={f.required} />}</label>)}
      <div className="mt-6 flex gap-3"><button className="btn-primary">Save</button><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button></div></form></div>}
  </>;
}
