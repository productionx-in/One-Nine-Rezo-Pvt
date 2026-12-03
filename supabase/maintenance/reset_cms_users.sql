-- ==============================================================================
-- RESET ALL CMS LOGINS  (run manually in the Supabase SQL Editor — not a migration)
--
-- Deletes every CMS user. Content (projects, pages, enquiries, media) is kept.
-- After running STEP 1 nobody can log in, so do STEP 2 straight away.
-- ==============================================================================

-- STEP 1 ── remove all users -----------------------------------------------
begin;
  update public.global_settings   set updated_by  = null where updated_by  is not null;
  update public.homepage_sections set updated_by  = null where updated_by  is not null;
  update public.pages             set updated_by  = null where updated_by  is not null;
  update public.projects          set updated_by  = null where updated_by  is not null;
  update public.media             set uploaded_by = null where uploaded_by is not null;
  -- enquiries.assigned_to and audit_logs.user_id are ON DELETE SET NULL already.
  delete from public.user_profiles;   -- (also cascades from auth.users)
  delete from auth.users;             -- removes every login, including old password hashes
commit;

-- STEP 2 ── create your first super admin ------------------------------------
-- a) Supabase Dashboard → Authentication → Users → "Add user" → "Create new user"
--    Enter your email and a NEW strong password, tick "Auto Confirm User".
-- b) Then run this once (replace the email):
insert into public.user_profiles (id, email, full_name, role, is_active)
select id, email, 'Kranthi Kurapati', 'super_admin', true
from auth.users
where email = 'REPLACE_WITH_YOUR_EMAIL'
on conflict (id) do update set role = 'super_admin', is_active = true;

-- c) Log in at /admin/login, then add everyone else under Admin → Users.
-- Also: Dashboard → Authentication → Providers → Email → keep "Allow new users to
-- sign up" OFF so nobody can self-register.
