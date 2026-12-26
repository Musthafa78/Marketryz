import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { usePathname } from "./shim-navigation";
import { SiteShell } from "@/components/SiteShell";
import { HomeView } from "@/components/views/Home";
import { ServicesIndex, ServiceView } from "@/components/views/ServiceViews";
import { SolutionsIndex, SolutionView, IndustriesIndex, IndustryView, TechnologiesView } from "@/components/views/CatalogViews";
import { InsightsIndex, PostView, CasesIndex, CaseView } from "@/components/views/ContentViews";
import { CompanyView, CareersView, ContactView, LegalView, BrochureView, companyPages } from "@/components/views/CompanyViews";
import { NotFoundView } from "@/components/views/NotFound";
import { AdminShell, Overview, ResourceTable } from "@/components/admin/AdminUI";
import { findResource } from "@/lib/admin";
import { findCategory, findSub } from "@/lib/content/services";
import { findSolution } from "@/lib/content/solutions";
import { findIndustry } from "@/lib/content/industries";
import { posts } from "@/lib/content/insights";
import { cases } from "@/lib/content/cases";

const now = "2026-12-20";
const sample: Record<string, any[]> = {
  leads: [{ id: "1", full_name: "Sample Contact A", company: "Example Retail (sample)", service: "Software Development", budget: "Not decided", status: "new", created_at: now }, { id: "2", full_name: "Sample Contact B", company: "Example Health (sample)", service: "Quality Engineering", budget: "₹5–25 lakh", status: "qualified", created_at: now }, { id: "3", full_name: "Sample Contact C", company: "Example Freight (sample)", service: "AI & Generative AI", budget: "₹25 lakh–1 crore", status: "proposal", created_at: now }],
  applications: [{ id: "1", full_name: "Sample Applicant", role: "General application", department: "Quality assurance", experience: "3–5 years", status: "received", created_at: now }],
  subscribers: [{ id: "1", email: "reader@example.com", status: "subscribed", created_at: now }],
};
function Admin({ path }: { path: string }) {
  const key = path.split("/")[2], r = key ? findResource(key) : null;
  return <AdminShell demo user={{ email: "demo@example.com", role: "admin" }}>{r ? <ResourceTable key={r.key} demo role="admin" resource={r} rows={sample[r.key] ?? []} /> : <Overview stats={[["Leads", 3], ["Applications", 1], ["Subscribers", 1], ["Published posts", 0]]} leads={sample.leads} byService={[["Software Development", 1], ["Quality Engineering", 1], ["AI & Generative AI", 1]]} views={[["/", 12], ["/services", 7], ["/contact", 3]]} />}</AdminShell>;
}
function route(path: string): React.ReactNode {
  const [, a, b] = path.split("/");
  if (!a) return <HomeView />;
  if (a === "services") return !b ? <ServicesIndex /> : findCategory(b) || findSub(b) ? <ServiceView slug={b} /> : null;
  if (a === "solutions") return !b ? <SolutionsIndex /> : findSolution(b) ? <SolutionView slug={b} /> : null;
  if (a === "industries") return !b ? <IndustriesIndex /> : findIndustry(b) ? <IndustryView slug={b} /> : null;
  if (a === "technologies") return <TechnologiesView />;
  if (a === "insights") return !b ? <InsightsIndex /> : posts.some((p) => p.slug === b) ? <PostView slug={b} /> : null;
  if (a === "case-studies") return !b ? <CasesIndex /> : cases.some((p) => p.slug === b) ? <CaseView slug={b} /> : null;
  if (a === "company") return companyPages[b] ? <CompanyView key={b} slug={b} /> : null;
  if (a === "careers") return <CareersView />;
  if (a === "contact") return <ContactView />;
  if (a === "legal") return <LegalView slug={b} />;
  if (a === "brochure") return <BrochureView />;
  return null;
}
function App() {
  const path = usePathname();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }); }, [path]);
  if (path.startsWith("/admin")) return <Admin path={path} />;
  return <SiteShell><div key={path}>{route(path) ?? <NotFoundView />}</div></SiteShell>;
}
createRoot(document.getElementById("root")!).render(<App />);
