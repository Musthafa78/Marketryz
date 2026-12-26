import { applicationSchema } from "@/lib/schemas";
import { handleForm } from "@/lib/server/submit";
export const POST = (req: Request) => handleForm(req, { bucket: "resumes", table: "applications", schema: applicationSchema, subject: "New job application", requireFile: true,
  map: (d) => ({ full_name: d.fullName, email: d.email, phone: d.phone, role: d.role, department: d.department, experience: d.experience, message: d.message, consent_at: new Date().toISOString() }) });
