"use client";
/* Success is only ever reported when the server confirms it stored the submission. */
export async function submitJson(url: string, body: object | FormData): Promise<{ ok: boolean; error?: string; reference?: string }> {
  const notConnected = "Not sent: this preview has no backend connected, so nothing was stored.";
  if (typeof window !== "undefined" && (window as any).__PREVIEW__) return { ok: false, error: notConnected };
  try {
    const res = await fetch(url, body instanceof FormData ? { method: "POST", body } : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.ok ? { ok: true, reference: data.reference } : { ok: false, error: data.error || "Submission failed. Please try again." };
  } catch { return { ok: false, error: "Network error. Your details have not been sent." }; }
}
