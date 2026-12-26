# Marketryz — corporate website

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Three.js, React Hook Form, Zod, Supabase.

## Setup
1. Node 20+. `npm install`
2. `cp .env.example .env.local`
3. `npm run dev` (http://localhost:3000). The public site works without a backend; forms then say nothing was stored.

### Backend
1. Create a Supabase project and run `supabase/schema.sql` in the SQL editor.
2. Set `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
3. Turn off public sign-up (Authentication settings), create your user, then:
   `insert into profiles (id, role) select id, 'admin' from auth.users where email = 'you@example.com';`
4. Sign in at `/admin/login`.

### Production
`npm run build && npm start`, or deploy to Vercel. Set `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap). `NEXT_PUBLIC_*` values need a rebuild.

`npm run preview` regenerates the single-file preview in `dist/`.

## Structure
```
app/(site)/      public routes (thin server wrappers: data + metadata)
app/admin/       separate admin portal (login + role-checked pages)
app/api/         form, tracking, knowledge and admin endpoints
components/      layout, home, views (pages), forms, admin, ui
lib/content/     services, solutions, industries, insights, scenarios, company data
lib/server/      database, auth, validation guards, notifications (server only)
lib/             search, assistant, Zod schemas, admin resource config
supabase/        schema.sql
preview/         bundles the same components into one HTML file
```

## Architecture
Browser → Next.js route handler → origin check, rate limit, honeypot, Zod, file signature check → Supabase (service role) → email / CRM webhook.
All tables have row-level security with no policies, so the public key cannot read or write them.

Roles: `admin` everything; `editor` content, SEO, knowledge, media; `sales` leads, enquiries, subscribers; `recruiter` jobs, applications; `viewer` leads (read only).

## Status
| Feature | State |
|---|---|
| Pages, navigation, search, filters, demos (simulated), assistant (keyword knowledge base), cookie consent | Works now |
| Lead, application, newsletter storage; file uploads | Needs Supabase |
| Admin portal, exports, audit log, media | Needs Supabase; not yet exercised against a live project |
| Email notification | Needs Resend keys |
| CRM | Needs `CRM_WEBHOOK_URL` |
| Booking, WhatsApp, social links, brochure PDF | Needs the matching public variable |
| LLM-backed assistant | Implement `Provider` in `lib/assistant.ts` |
| Other languages | `lib/i18n.ts` covers primary navigation only |
| Admin "Settings" | Stored, but the public site does not read them yet |
| Admin "SEO" | Applies to services, solutions, industries, technologies, insights, scenarios, careers and contact |
| "Service content" | Replaces a service page's lead summary |

## Before launch
- Add contact details, leadership names and real case studies.
- Have the legal pages reviewed and set retention periods.
- Replace the in-memory rate limiter with a shared store if running multiple instances; run behind a proxy that sets the client IP.
- Admin sessions end when the access token expires (about an hour); add refresh and MFA for heavier use.
- The CSP allows inline scripts; move to nonces for a stricter policy.
- `npm audit` reports advisories in `postcss` (bundled in Next.js, build time) and `unzipper` (in ExcelJS; this app only writes workbooks). Re-check when upgrading.
- Re-run Lighthouse and an accessibility review on the deployed site.
