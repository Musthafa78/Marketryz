import { categories, allSubs } from "./content/services";
import { solutions } from "./content/solutions";
import { industries } from "./content/industries";
import { posts } from "./content/insights";
export type Hit = { title: string; href: string; group: string; text: string };
const pages: [string, string, string][] = [["About Marketryz","/company/about","about vision mission values"],["Careers","/careers","jobs internship apply resume"],["Contact / Project enquiry","/contact","quote quotation consultation talk expert"],["Technologies","/technologies","stack tools"],["Case studies","/case-studies","scenarios examples"],["Engagement models","/company/engagement-models","pricing fixed time material"],["Innovation","/company/innovation","research labs"],["Privacy policy","/legal/privacy","data"]];
export const index: Hit[] = [
  ...categories.map((c) => ({ title: c.title, href: `/services/${c.slug}`, group: "Services", text: c.summary })),
  ...allSubs.map((s) => ({ title: s.title, href: `/services/${s.slug}`, group: "Services", text: s.summary })),
  ...solutions.map((s) => ({ title: s.title, href: `/solutions/${s.slug}`, group: "Solutions", text: s.summary })),
  ...industries.map((s) => ({ title: s.title, href: `/industries/${s.slug}`, group: "Industries", text: s.summary })),
  ...posts.map((s) => ({ title: s.title, href: `/insights/${s.slug}`, group: "Insights", text: s.excerpt })),
  ...pages.map(([title, href, text]) => ({ title, href, group: "Pages", text })),
];
const stop = new Set("a an the i we you to of for and or my our can do need want with in on is are how what me about help looking build some".split(" "));
export function search(q: string, limit = 24): Hit[] {
  const terms = q.toLowerCase().split(/[^a-z0-9.+#]+/).filter((t) => t.length > 1 && !stop.has(t));
  if (!terms.length) return [];
  return index.map((h) => {
    const t = h.title.toLowerCase(), words = t.split(/[^a-z0-9.+#]+/), x = h.text.toLowerCase();
    let s = 0;
    for (const w of terms) s += words.includes(w) ? 8 : words.some((v) => v.startsWith(w)) ? 5 : new RegExp(`\\b${w.replace(/[.+]/g, "\\$&")}`).test(x) ? 2 : 0;
    if (t.includes(q.toLowerCase().trim())) s += 12;
    return { h, s };
  }).filter((r) => r.s > 0).sort((a, b) => b.s - a.s || a.h.title.length - b.h.title.length).slice(0, limit).map((r) => r.h);
}
