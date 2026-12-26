/* Knowledge-based provider. To add an LLM later, implement Provider against /api/assistant and swap it in. */
import { search } from "./search";
import { brand, contact } from "./content/site";
export type Reply = { text: string; links?: { label: string; href: string }[] };
export type Provider = (message: string) => Promise<Reply>;
export type Intent = { match: RegExp; reply: Reply };
export const intents: Intent[] = [
  { match: /\b(quote|quotation|pricing|price|cost|budget|estimate)\b/i, reply: { text: "Pricing depends on scope, so I won't guess a figure. Share a few details in the project form and the team can prepare a quotation.", links: [{ label: "Request a quotation", href: "/contact" }, { label: "Engagement models", href: "/company/engagement-models" }] } },
  { match: /\b(consult|meeting|call|book|demo|expert|contact|human|team|enquiry|inquiry|project)\b/i, reply: { text: "You can request a consultation or submit a project enquiry here. Pick a preferred contact method and time frame in the form.", links: [{ label: "Talk to an expert", href: "/contact" }] } },
  { match: /\b(job|career|intern|hiring|resume|apply|vacanc)/i, reply: { text: "Openings are listed only when real roles are available. You can always send a general or internship application.", links: [{ label: "Careers", href: "/careers" }] } },
  { match: /\b(technolog|stack|framework|language)/i, reply: { text: "We work with modern frontend, backend, mobile, AI, cloud, data, testing and security tools.", links: [{ label: "Explore technologies", href: "/technologies" }] } },
  { match: /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/i, reply: { text: `Hello. I can help you find services and solutions at ${brand.name}, or start an enquiry. What are you working on?` } },
];
type Entry = { keywords: string; answer: string; link_label?: string; link_href?: string };
let managed: Promise<Entry[]> | null = null;
/* Entries edited in the admin portal take priority over the built-in answers. */
const loadManaged = () => (managed ??= typeof window === "undefined" || (window as any).__PREVIEW__ ? Promise.resolve([]) : fetch("/api/knowledge").then((r) => (r.ok ? r.json() : [])).catch(() => []));
export const knowledgeAssistant: Provider = async (m) => {
  const q = m.toLowerCase();
  const own = (await loadManaged()).find((e: Entry) => e.keywords.split(",").some((k: string) => k.trim() && q.includes(k.trim().toLowerCase())));
  if (own) return { text: own.answer, links: own.link_href ? [{ label: own.link_label || "Read more", href: own.link_href }] : undefined };
  const intent = intents.find((i) => i.match.test(m.trim()));
  if (intent) return intent.reply;
  const hits = search(m, 3);
  if (hits.length) return { text: `These look closest to what you described. ${hits[0].title}: ${hits[0].text}`, links: hits.map((h) => ({ label: h.title, href: h.href })) };
  return { text: "I don't have an answer for that in my knowledge base. The team can help directly." + (contact.email ? ` You can email ${contact.email}.` : ""), links: [{ label: "Contact the team", href: "/contact" }] };
};
