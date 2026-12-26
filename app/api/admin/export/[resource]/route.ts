import ExcelJS from "exceljs";
import { findResource } from "@/lib/admin";
import { session } from "@/lib/server/auth";
import { db } from "@/lib/server/db";
import { fail } from "@/lib/server/guard";

/* Neutralise spreadsheet formula injection. */
const safe = (v: unknown) => { const s = String(v ?? ""); return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s; };
export async function GET(req: Request, ctx: { params: Promise<{ resource: string }> }) {
  const r = findResource((await ctx.params).resource), user = await session();
  if (!user) return fail("Sign in required", 401);
  if (!r || !r.read.includes(user.role)) return fail("Not permitted", 403);
  const sb = db()!; const { data, error } = await sb.from(r.table).select("*").limit(10000); if (error) return fail("Export failed", 500);
  const keys = data.length ? Object.keys(data[0]) : r.columns;
  const rows = data.map((d: any) => keys.map((k) => safe(d[k])));
  await sb.from("audit_logs").insert({ actor: user.email, action: "export", resource: r.key, record_id: "*" });
  if (new URL(req.url).searchParams.get("format") === "xlsx") {
    const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet(r.label); ws.addRow(keys).font = { bold: true }; ws.addRows(rows);
    return new Response(await wb.xlsx.writeBuffer(), { headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="${r.key}.xlsx"` } });
  }
  const csv = [keys, ...rows].map((l) => l.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\r\n");
  return new Response("\ufeff" + csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${r.key}.csv"` } });
}
