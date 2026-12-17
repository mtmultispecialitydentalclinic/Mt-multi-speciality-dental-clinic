-- Run this in Supabase SQL Editor to immediately fix "permission denied for table ..."
-- and register your existing Supabase Auth user (mtdentalclinic@gmail.com) as Clinic Admin.

GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT INSERT ON appointments TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO anon;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO authenticated, service_role;

-- Register existing Supabase Auth users into admin_users
INSERT INTO admin_users (user_id, email, full_name, role, is_active)
SELECT id, COALESCE(email, 'mtdentalclinic@gmail.com'), 'Clinic Admin', 'super_admin', true
FROM auth.users
WHERE email = 'mtdentalclinic@gmail.com'
ON CONFLICT (user_id) DO UPDATE SET is_active = true, role = 'super_admin';
