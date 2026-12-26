import { z } from "zod";
const t = (min: number, max: number, msg: string) => z.string().trim().min(min, msg).max(max);
export const leadSchema = z.object({
  fullName: t(2, 100, "Enter your full name"),
  email: z.string().trim().email("Enter a valid business email"),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number"),
  company: t(2, 120, "Enter your company name"),
  country: t(2, 80, "Enter your country"),
  service: t(2, 120, "Choose a service"),
  description: t(30, 4000, "Describe your project in at least 30 characters"),
  budget: t(1, 60, "Choose a budget range"),
  timeline: t(1, 60, "Choose a timeline"),
  contactMethod: z.enum(["Email", "Phone", "WhatsApp", "Video call"]),
  consent: z.literal(true, { message: "Consent is required to submit" }),
});
export type Lead = z.infer<typeof leadSchema>;
export const applicationSchema = z.object({
  fullName: t(2, 100, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email"),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{7,20}$/, "Enter a valid phone number"),
  role: t(1, 160, "Choose a role"),
  department: t(1, 80, "Choose a department"),
  experience: t(1, 40, "Choose your experience"),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true, { message: "Consent is required to submit" }),
});
export const newsletterSchema = z.object({ email: z.string().trim().email("Enter a valid email"), consent: z.literal(true) });
export const ACCEPT: Record<string, number[]> = { pdf: [0x25, 0x50, 0x44, 0x46], doc: [0xd0, 0xcf, 0x11, 0xe0], docx: [0x50, 0x4b, 0x03, 0x04] };
export const MAX_FILE = 4 * 1024 * 1024;
