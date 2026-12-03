-- ==============================================================================
-- One Nine Rezo Private Limited — Complete Database Schema & RLS Policies
-- Migration: 001_initial_schema.sql
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. ENUMS
-- ------------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE user_role AS ENUM (
    'super_admin',
    'administrator',
    'content_editor',
    'project_manager',
    'lead_manager'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE project_relationship_type AS ENUM (
    'onr_developed',
    'onr_promoted',
    'third_party_marketed'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE enquiry_status AS ENUM (
    'New',
    'Contacted',
    'Qualified',
    'In Discussion',
    'Converted',
    'Closed',
    'Not Relevant'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE domain_verification_status AS ENUM (
    'pending',
    'verified',
    'failed'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ------------------------------------------------------------------------------
-- 2. ROLES, PERMISSIONS & USER PROFILES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.role_permissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role user_role NOT NULL,
  permission TEXT NOT NULL,
  UNIQUE(role, permission)
);

CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT '',
  role user_role NOT NULL DEFAULT 'content_editor',
  custom_permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  assigned_project_ids UUID[] NOT NULL DEFAULT '{}',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 3. GLOBAL SETTINGS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.global_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_key TEXT NOT NULL UNIQUE DEFAULT 'default',
  company_name TEXT NOT NULL DEFAULT 'One Nine Rezo Private Limited',
  brand_motto TEXT NOT NULL DEFAULT 'Building Confidence. Delivering Homes.',
  founder_name TEXT NOT NULL DEFAULT 'Kurapati Kranti Kumar Raju',
  logo_light_url TEXT NOT NULL DEFAULT '/images/logo-onr-light.svg',
  logo_dark_url TEXT NOT NULL DEFAULT '/images/logo-onr-dark.svg',
  secondary_logo_url TEXT DEFAULT '',
  favicon_url TEXT DEFAULT '/favicon.ico',
  brand_colors JSONB NOT NULL DEFAULT '{
    "primary_blue": "#78B5E8",
    "deep_blue": "#24547A",
    "light_blue": "#EAF5FC",
    "pure_white": "#FFFFFF",
    "soft_bg": "#F7FAFC",
    "nature_green": "#78966B",
    "light_green": "#EEF4EA",
    "dark_text": "#263746",
    "secondary_text": "#6B7782"
  }'::jsonb,
  typography JSONB NOT NULL DEFAULT '{
    "heading_font": "Plus Jakarta Sans",
    "body_font": "Inter"
  }'::jsonb,
  navigation JSONB NOT NULL DEFAULT '[]'::jsonb,
  header_ctas JSONB NOT NULL DEFAULT '{}'::jsonb,
  footer_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  contact_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  seo_defaults JSONB NOT NULL DEFAULT '{}'::jsonb,
  notification_settings JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id)
);

-- ------------------------------------------------------------------------------
-- 4. HOMEPAGE SECTIONS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.homepage_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT NOT NULL UNIQUE,
  section_type TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL DEFAULT '',
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  media_url TEXT DEFAULT '',
  mobile_media_url TEXT DEFAULT '',
  video_url TEXT DEFAULT '',
  overlay_opacity NUMERIC(3,2) NOT NULL DEFAULT 0.35,
  cta_primary_label TEXT DEFAULT '',
  cta_primary_href TEXT DEFAULT '',
  cta_secondary_label TEXT DEFAULT '',
  cta_secondary_href TEXT DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT true,
  draft_data JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id)
);

-- ------------------------------------------------------------------------------
-- 5. CMS PAGES
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.pages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  page_type TEXT NOT NULL DEFAULT 'standard',
  hero_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published BOOLEAN NOT NULL DEFAULT true,
  is_system_page BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id)
);

-- ------------------------------------------------------------------------------
-- 6. PROJECTS & RELATIONSHIPS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_relationships (
  code project_relationship_type PRIMARY KEY,
  label TEXT NOT NULL,
  badge_text TEXT NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Residential Developments',
  status_label TEXT NOT NULL DEFAULT 'Upcoming',
  relationship_type project_relationship_type,
  relationship_disclosure TEXT NOT NULL DEFAULT '',
  developer_name TEXT NOT NULL DEFAULT '',
  developer_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  location TEXT NOT NULL DEFAULT '',
  short_description TEXT NOT NULL DEFAULT '',
  full_description TEXT NOT NULL DEFAULT '',
  hero_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  sections JSONB NOT NULL DEFAULT '[]'::jsonb,
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  specifications JSONB NOT NULL DEFAULT '[]'::jsonb,
  location_advantages JSONB NOT NULL DEFAULT '[]'::jsonb,
  floor_plans JSONB NOT NULL DEFAULT '[]'::jsonb,
  brochures JSONB NOT NULL DEFAULT '[]'::jsonb,
  gallery JSONB NOT NULL DEFAULT '[]'::jsonb,
  videos JSONB NOT NULL DEFAULT '[]'::jsonb,
  contact_details JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  is_microsite_enabled BOOLEAN NOT NULL DEFAULT false,
  microsite_branding JSONB NOT NULL DEFAULT '{
    "logo_url": "",
    "primary_color": "#24547A",
    "accent_color": "#78966B",
    "background_color": "#FFFFFF",
    "text_color": "#263746",
    "show_onr_attribution": true,
    "attribution_text": "Marketing enquiries managed by One Nine Rezo"
  }'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by UUID REFERENCES auth.users(id),
  CONSTRAINT published_requires_relationship CHECK (
    is_published = false OR relationship_type IS NOT NULL
  )
);

-- ------------------------------------------------------------------------------
-- 7. MULTI-DOMAIN & SUBDOMAIN MAPPING
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.domains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  domain TEXT NOT NULL UNIQUE,
  domain_type TEXT NOT NULL CHECK (domain_type IN ('subdomain', 'custom')),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  verification_status domain_verification_status NOT NULL DEFAULT 'pending',
  verification_token TEXT NOT NULL DEFAULT encode(gen_random_bytes(16), 'hex'),
  ssl_status TEXT NOT NULL DEFAULT 'pending' CHECK (ssl_status IN ('pending', 'active')),
  is_primary BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 8. MEDIA LIBRARY
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  public_url TEXT DEFAULT '',
  bucket TEXT NOT NULL DEFAULT 'public-media',
  file_type TEXT NOT NULL DEFAULT 'image',
  mime_type TEXT NOT NULL DEFAULT 'image/jpeg',
  size_bytes BIGINT NOT NULL DEFAULT 0,
  width INTEGER,
  height INTEGER,
  alt_text TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  is_private BOOLEAN NOT NULL DEFAULT false,
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 9. ENQUIRIES & LEAD MANAGEMENT
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  organisation TEXT DEFAULT '',
  enquiry_category TEXT NOT NULL DEFAULT 'general',
  project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
  project_name TEXT DEFAULT '',
  source_page TEXT NOT NULL DEFAULT '/',
  domain TEXT NOT NULL DEFAULT 'oneninerezo.com',
  message TEXT NOT NULL DEFAULT '',
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  status enquiry_status NOT NULL DEFAULT 'New',
  assigned_to UUID REFERENCES public.user_profiles(id) ON DELETE SET NULL,
  notes JSONB NOT NULL DEFAULT '[]'::jsonb,
  ip_hash TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 10. SEO METADATA
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.seo_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('global', 'page', 'project', 'microsite')),
  entity_id TEXT NOT NULL,
  slug TEXT NOT NULL DEFAULT '',
  seo_title TEXT NOT NULL DEFAULT '',
  meta_description TEXT NOT NULL DEFAULT '',
  canonical_url TEXT DEFAULT '',
  og_title TEXT DEFAULT '',
  og_description TEXT DEFAULT '',
  og_image_url TEXT DEFAULT '',
  no_index BOOLEAN NOT NULL DEFAULT false,
  structured_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(entity_type, entity_id)
);

-- ------------------------------------------------------------------------------
-- 11. AUDIT LOGS
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  user_email TEXT NOT NULL DEFAULT '',
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT DEFAULT '',
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  ip_address TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ------------------------------------------------------------------------------
-- 12. HELPER FUNCTIONS FOR RLS
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS user_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.user_profiles WHERE id = auth.uid() AND is_active = true LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.has_any_role(allowed_roles user_role[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid() AND is_active = true AND role = ANY(allowed_roles)
  );
$$;

-- ------------------------------------------------------------------------------
-- 13. ROW LEVEL SECURITY POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE public.role_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.global_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_relationships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.domains ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seo_metadata ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public read global_settings" ON public.global_settings FOR SELECT USING (true);
CREATE POLICY "Public read published homepage_sections" ON public.homepage_sections FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published pages" ON public.pages FOR SELECT USING (is_published = true);
CREATE POLICY "Public read project_relationships" ON public.project_relationships FOR SELECT USING (true);
CREATE POLICY "Public read published projects" ON public.projects FOR SELECT USING (is_published = true);
CREATE POLICY "Public read verified domains" ON public.domains FOR SELECT USING (true);
CREATE POLICY "Public read public media" ON public.media FOR SELECT USING (is_private = false);
CREATE POLICY "Public read seo_metadata" ON public.seo_metadata FOR SELECT USING (true);

-- Public insert for enquiries (rate-limited & validated via API)
CREATE POLICY "Public insert enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);

-- Admin & Editor Policies
CREATE POLICY "Admins read all user_profiles" ON public.user_profiles FOR SELECT
  USING (auth.uid() = id OR public.has_any_role(ARRAY['super_admin','administrator']::user_role[]));

CREATE POLICY "Super admins manage user_profiles" ON public.user_profiles FOR ALL
  USING (public.has_any_role(ARRAY['super_admin']::user_role[]));

CREATE POLICY "Admins manage global_settings" ON public.global_settings FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator']::user_role[]));

CREATE POLICY "Editors manage homepage_sections" ON public.homepage_sections FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','content_editor']::user_role[]));

CREATE POLICY "Editors manage pages" ON public.pages FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','content_editor']::user_role[]));

CREATE POLICY "Project roles manage projects" ON public.projects FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','project_manager','content_editor']::user_role[]));

CREATE POLICY "Admins manage domains" ON public.domains FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','project_manager']::user_role[]));

CREATE POLICY "Staff manage media" ON public.media FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','content_editor','project_manager']::user_role[]));

CREATE POLICY "Lead managers manage enquiries" ON public.enquiries FOR SELECT
  USING (public.has_any_role(ARRAY['super_admin','administrator','lead_manager','project_manager']::user_role[]));

CREATE POLICY "Lead managers update enquiries" ON public.enquiries FOR UPDATE
  USING (public.has_any_role(ARRAY['super_admin','administrator','lead_manager']::user_role[]));

CREATE POLICY "Editors manage seo_metadata" ON public.seo_metadata FOR ALL
  USING (public.has_any_role(ARRAY['super_admin','administrator','content_editor','project_manager']::user_role[]));

CREATE POLICY "Admins read audit_logs" ON public.audit_logs FOR SELECT
  USING (public.has_any_role(ARRAY['super_admin','administrator']::user_role[]));

CREATE POLICY "Authenticated insert audit_logs" ON public.audit_logs FOR INSERT
  WITH CHECK (auth.uid() IS NOT NULL);

-- ------------------------------------------------------------------------------
-- 14. STORAGE BUCKETS (Run in Supabase SQL Editor)
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('public-media', 'public-media', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('private-documents', 'private-documents', false)
ON CONFLICT (id) DO NOTHING;

-- Public read for public-media bucket
CREATE POLICY "Public read public-media" ON storage.objects FOR SELECT
  USING (bucket_id = 'public-media');

CREATE POLICY "Staff upload public-media" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'public-media' AND auth.uid() IS NOT NULL);

CREATE POLICY "Staff upload private-documents" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'private-documents' AND auth.uid() IS NOT NULL);

CREATE POLICY "Staff read private-documents" ON storage.objects FOR SELECT
  USING (bucket_id = 'private-documents' AND public.has_any_role(ARRAY['super_admin','administrator','lead_manager','project_manager']::user_role[]));
