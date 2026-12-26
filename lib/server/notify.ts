import "server-only";
/** Email (Resend) and CRM webhook. Failures are logged and never lose the stored record. */
export async function notify(subject: string, record: Record<string, unknown>) {
  const jobs: Promise<unknown>[] = [];
  const { RESEND_API_KEY, NOTIFY_EMAIL, MAIL_FROM, CRM_WEBHOOK_URL } = process.env;
  if (RESEND_API_KEY && NOTIFY_EMAIL && MAIL_FROM) jobs.push(fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: MAIL_FROM, to: NOTIFY_EMAIL.split(","), subject, text: Object.entries(record).map(([k, v]) => `${k}: ${v ?? ""}`).join("\n") }) }));
  if (CRM_WEBHOOK_URL) jobs.push(fetch(CRM_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ event: subject, record }) }));
  for (const r of await Promise.allSettled(jobs)) if (r.status === "rejected" || !(r.value as Response).ok) console.error("notification failed", subject);
}
