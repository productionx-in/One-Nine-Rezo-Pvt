-- Newer Supabase projects do not auto-grant table access to the API roles.
-- Row Level Security still decides which rows each role may touch; these grants only let the roles reach the tables.
GRANT USAGE ON SCHEMA public TO anon, authenticated;

GRANT SELECT ON public.global_settings, public.homepage_sections, public.pages, public.project_relationships,
  public.projects, public.domains, public.media, public.seo_metadata TO anon;
GRANT INSERT ON public.enquiries TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.role_permissions, public.user_profiles, public.global_settings,
  public.homepage_sections, public.pages, public.project_relationships, public.projects, public.domains,
  public.media, public.enquiries, public.seo_metadata, public.audit_logs TO authenticated;

GRANT EXECUTE ON FUNCTION public.get_user_role(), public.has_any_role(user_role[]) TO anon, authenticated;
