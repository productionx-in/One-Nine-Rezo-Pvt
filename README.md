# One Nine Rezo Private Limited — Website & Multi-Tenant CMS Platform

**Domain:** `oneninerezo.com`  
**Company:** One Nine Rezo Private Limited  
**Brand Motto:** Building Confidence. Delivering Homes.

This repository contains the complete, production-ready full-stack corporate website, individual project landing page builder, multi-domain third-party project microsite engine, and CMS administration platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase (PostgreSQL, Auth, Storage, RLS)**.

---

## 1. Running Locally

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment variables**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase project URL, anon key, and service-role key.
   *(Note: The public corporate website and project demo pages also render cleanly with default placeholder data before Supabase is connected, while CMS authentication, database writes, media uploads, and enquiry persistence require Supabase.)*
3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
   - Admin CMS: `http://localhost:3000/admin`
   - Microsite local preview: `http://veranda-greens.localhost:3000` or `http://localhost:3000/microsite/veranda-greens.oneninerezo.com`

---

## 2. Configuring Supabase

1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** in your Supabase Dashboard and execute the three migration files in order:
   - `supabase/migrations/001_initial_schema.sql` (Tables, Enums, RLS Policies, Storage Buckets `public-media` & `private-documents`)
   - `supabase/migrations/002_seed_data.sql` (Role Permissions, Project Relationships, Global Settings, Homepage Sections, System Pages)
   - `supabase/migrations/003_sample_projects.sql` (Editable Demonstration Projects & Subdomain Mapping)
3. Copy your `Project URL`, `anon public` key, and `service_role` key into `.env.local` (and Vercel Environment Variables).

---

## 3. Creating the First Super Admin User

1. In Supabase Dashboard → **Authentication → Users**, click **Add User** (create your Super Admin email & password, e.g., `admin@oneninerezo.com`).
2. Copy the new user's **UUID** and run this SQL in the Supabase SQL Editor:
   ```sql
   INSERT INTO public.user_profiles (id, email, full_name, role, is_active)
   VALUES (
     'PASTE-AUTH-USER-UUID-HERE',
     'admin@oneninerezo.com',
     'Super Administrator',
     'super_admin',
     true
   );
   ```
3. Sign in at `https://oneninerezo.com/admin/login`. Once logged in, you can create additional team accounts (`administrator`, `content_editor`, `project_manager`, `lead_manager`) directly from **CMS → Users & Audit**.

---

## 4. Deploying to Vercel & Wildcard Subdomains

1. Push this repository to GitHub/GitLab/Bitbucket and import it into **Vercel**.
2. Add all environment variables from `.env.example` in Vercel **Project Settings → Environment Variables**.
   - Never expose `SUPABASE_SERVICE_ROLE_KEY` as a `NEXT_PUBLIC_` variable.
3. **Connect Main Domain**:
   - In Vercel **Project Settings → Domains**, add `oneninerezo.com` and `www.oneninerezo.com`.
4. **Configure Wildcard Subdomains (`*.oneninerezo.com`)**:
   - Add `*.oneninerezo.com` in Vercel **Project Settings → Domains**.
   - Point your DNS wildcard CNAME (`*`) to `cname.vercel-dns.com` (or use Vercel Nameservers for automatic wildcard SSL).
5. **Custom Third-Party Domains**:
   - Add the custom domain in Vercel **Domains**, then map it to the target project inside **CMS → Domains & Microsites**.

---

## 5. Managing Content, Projects & Enquiries

- **Edit Homepage**: Go to `/admin/homepage` to edit headlines, copy, desktop/mobile images, video backgrounds, CTAs, show/hide sections, or reorder sections.
- **Brand Settings**: Go to `/admin/settings` to update logos (light/dark/SVG/PNG), colour tokens, contact details, and footer copy.
- **Add a Project**: Go to `/admin/projects` → **New Project**. You must assign a **Relationship Role** (`ONR Developed`, `ONR Promoted / Development Partner`, or `Third-Party Project Marketed by ONR`) before publishing.
- **Create a Third-Party Microsite**: Enable **Independent Branded Microsite** on the project, configure its independent logo & colours, and map a subdomain or custom domain in `/admin/domains`.
- **Manage Enquiries**: Go to `/admin/enquiries` to filter leads by status, category, or project, add internal notes, update statuses, or export to CSV.

---

## 6. Verification Commands

```bash
npm run typecheck
npm run test
npm run build
```
