import { leadSchema } from "@/lib/schemas";
import { handleForm } from "@/lib/server/submit";
export const POST = (req: Request) => handleForm(req, { bucket: "leads", table: "leads", schema: leadSchema, subject: "New project enquiry",
  map: (d) => ({ full_name: d.fullName, email: d.email, phone: d.phone, company: d.company, country: d.country, service: d.service, description: d.description, budget: d.budget, timeline: d.timeline, contact_method: d.contactMethod, consent_at: new Date().toISOString() }) });
