-- MT Multi Speciality Dental Clinic — Complete Supabase PostgreSQL Schema & RLS
-- Run this in Supabase SQL Editor.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Admin Users (maps authenticated Supabase Auth users to clinic admins)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL DEFAULT 'Clinic Admin',
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'receptionist')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper function for RLS admin checks
CREATE OR REPLACE FUNCTION public.is_clinic_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE user_id = auth.uid() AND is_active = true
  );
$$;

-- 2. Website Settings (Singleton configuration)
CREATE TABLE IF NOT EXISTS website_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_name TEXT NOT NULL DEFAULT 'MT Multi Speciality Dental Clinic',
  tagline TEXT DEFAULT 'Precision Multi-Speciality Dental Care',
  logo_url TEXT DEFAULT '/images/mt-logo.png',
  logo_public_id TEXT,
  favicon_url TEXT,
  favicon_public_id TEXT,
  primary_phone TEXT,
  whatsapp_number TEXT,
  email TEXT,
  address TEXT,
  google_maps_url TEXT,
  opening_hours TEXT,
  social_links JSONB NOT NULL DEFAULT '{}'::jsonb,
  seo_title TEXT NOT NULL DEFAULT 'MT Multi Speciality Dental Clinic | Advanced Dental Care',
  seo_description TEXT NOT NULL DEFAULT 'Book appointments with experienced dental specialists at MT Multi Speciality Dental Clinic.',
  footer_description TEXT,
  copyright_text TEXT DEFAULT '© MT Multi Speciality Dental Clinic. All rights reserved.',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Navigation Items
CREATE TABLE IF NOT EXISTS navigation_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label TEXT NOT NULL,
  href TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  is_cta BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Homepage Sections (Full CMS control for Dentix-style modular homepage)
CREATE TABLE IF NOT EXISTS homepage_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  section_key TEXT NOT NULL UNIQUE,
  section_label TEXT NOT NULL,
  eyebrow TEXT,
  title TEXT,
  highlighted_text TEXT,
  description TEXT,
  image_url TEXT,
  image_public_id TEXT,
  secondary_image_url TEXT,
  secondary_image_public_id TEXT,
  cta_primary_label TEXT,
  cta_primary_href TEXT,
  cta_secondary_label TEXT,
  cta_secondary_href TEXT,
  trust_text TEXT,
  show_trust_indicator BOOLEAN NOT NULL DEFAULT true,
  show_primary_cta BOOLEAN NOT NULL DEFAULT true,
  show_secondary_cta BOOLEAN NOT NULL DEFAULT true,
  background_style TEXT NOT NULL DEFAULT 'white' CHECK (background_style IN ('white', 'grey', 'charcoal', 'lime_soft')),
  content_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Doctors / Specialists
CREATE TABLE IF NOT EXISTS doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  qualification TEXT NOT NULL,
  specialization TEXT NOT NULL,
  bio TEXT,
  experience_years INTEGER NOT NULL DEFAULT 0,
  image_url TEXT,
  image_public_id TEXT,
  available_days TEXT,
  available_hours TEXT,
  whatsapp_enabled BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Dental Treatments / Services
CREATE TABLE IF NOT EXISTS treatments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL,
  detailed_description TEXT,
  icon_name TEXT DEFAULT 'Sparkles',
  image_url TEXT,
  image_public_id TEXT,
  duration_text TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_phone TEXT NOT NULL,
  treatment_id UUID REFERENCES treatments(id) ON DELETE SET NULL,
  doctor_id UUID REFERENCES doctors(id) ON DELETE SET NULL,
  treatment_name_snapshot TEXT,
  doctor_name_snapshot TEXT,
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  whatsapp_sent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Patient Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_photo_url TEXT,
  patient_photo_public_id TEXT,
  review_content TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  treatment_name TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Gallery Items (Photos, Videos, Before/After pairs)
CREATE TABLE IF NOT EXISTS gallery_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Clinic',
  media_type TEXT NOT NULL DEFAULT 'image' CHECK (media_type IN ('image', 'video', 'before_after')),
  media_url TEXT,
  media_public_id TEXT,
  before_image_url TEXT,
  before_image_public_id TEXT,
  after_image_url TEXT,
  after_image_public_id TEXT,
  description TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. WhatsApp Settings
CREATE TABLE IF NOT EXISTS whatsapp_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  whatsapp_number TEXT,
  is_enabled BOOLEAN NOT NULL DEFAULT true,
  cta_label TEXT NOT NULL DEFAULT 'Chat on WhatsApp',
  default_appointment_message TEXT NOT NULL DEFAULT 'Hello {{clinic_name}}, I would like to book an appointment.\n\nName: {{patient_name}}\nPhone: {{patient_phone}}\nTreatment: {{treatment_name}}\nDoctor: {{doctor_name}}\nPreferred Date: {{appointment_date}}\nPreferred Time: {{appointment_time}}',
  confirmation_message TEXT NOT NULL DEFAULT 'Hello {{patient_name}}, your appointment at {{clinic_name}} with {{doctor_name}} for {{treatment_name}} on {{appointment_date}} at {{appointment_time}} is confirmed.',
  cloud_api_enabled BOOLEAN NOT NULL DEFAULT false,
  default_template_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. WhatsApp Business Cloud API Templates (Meta-approved templates)
CREATE TABLE IF NOT EXISTS whatsapp_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL DEFAULT 'UTILITY',
  language_code TEXT NOT NULL DEFAULT 'en',
  body_preview TEXT NOT NULL,
  variables JSONB NOT NULL DEFAULT '[]'::jsonb,
  meta_status TEXT NOT NULL DEFAULT 'APPROVED' CHECK (meta_status IN ('APPROVED', 'PENDING', 'REJECTED')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Cloudinary Media Assets Registry
CREATE TABLE IF NOT EXISTS media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT,
  folder TEXT NOT NULL DEFAULT 'general',
  resource_type TEXT NOT NULL DEFAULT 'image' CHECK (resource_type IN ('image', 'video')),
  url TEXT NOT NULL,
  public_id TEXT NOT NULL UNIQUE,
  width INTEGER,
  height INTEGER,
  bytes INTEGER,
  format TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast queries
CREATE INDEX IF NOT EXISTS idx_nav_order ON navigation_items(display_order);
CREATE INDEX IF NOT EXISTS idx_sections_order ON homepage_sections(display_order);
CREATE INDEX IF NOT EXISTS idx_doctors_order ON doctors(display_order);
CREATE INDEX IF NOT EXISTS idx_treatments_order ON treatments(display_order);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON appointments(preferred_date);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON testimonials(display_order);
CREATE INDEX IF NOT EXISTS idx_gallery_order ON gallery_items(display_order);

-- Enable Row Level Security on all tables
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE treatments ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (only published/visible content)
CREATE POLICY "Public read website_settings" ON website_settings FOR SELECT USING (true);
CREATE POLICY "Public read navigation_items" ON navigation_items FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read homepage_sections" ON homepage_sections FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read active doctors" ON doctors FOR SELECT USING (is_active = true);
CREATE POLICY "Public read active treatments" ON treatments FOR SELECT USING (is_active = true);
CREATE POLICY "Public read visible testimonials" ON testimonials FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read visible gallery_items" ON gallery_items FOR SELECT USING (is_visible = true);
CREATE POLICY "Public read whatsapp_settings" ON whatsapp_settings FOR SELECT USING (true);
CREATE POLICY "Public read active whatsapp_templates" ON whatsapp_templates FOR SELECT USING (is_active = true);

-- Public Appointment Submission Policy
CREATE POLICY "Public insert appointments" ON appointments
  FOR INSERT WITH CHECK (
    char_length(patient_name) >= 2
    AND char_length(patient_phone) >= 6
    AND status = 'pending'
  );

-- Admin Full Access Policies
CREATE POLICY "Admin read admin_users" ON admin_users FOR SELECT USING (auth.uid() = user_id OR public.is_clinic_admin());
CREATE POLICY "Admin all website_settings" ON website_settings FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all navigation_items" ON navigation_items FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all homepage_sections" ON homepage_sections FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all doctors" ON doctors FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all treatments" ON treatments FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all appointments" ON appointments FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all testimonials" ON testimonials FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all gallery_items" ON gallery_items FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all whatsapp_settings" ON whatsapp_settings FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all whatsapp_templates" ON whatsapp_templates FOR ALL USING (public.is_clinic_admin());
CREATE POLICY "Admin all media_assets" ON media_assets FOR ALL USING (public.is_clinic_admin());

-- Initial Structural Setup (NO fabricated doctors, treatments, testimonials, or clinic photos)
INSERT INTO website_settings (clinic_name, tagline, logo_url, seo_title, seo_description)
SELECT
  'MT Multi Speciality Dental Clinic',
  'Precision Multi-Speciality Dental Care',
  '/images/mt-logo.png',
  'MT Multi Speciality Dental Clinic | Advanced Dental Care',
  'Book appointments with experienced dental specialists at MT Multi Speciality Dental Clinic.'
WHERE NOT EXISTS (SELECT 1 FROM website_settings);

INSERT INTO whatsapp_settings (is_enabled, cta_label)
SELECT true, 'Book via WhatsApp'
WHERE NOT EXISTS (SELECT 1 FROM whatsapp_settings);

INSERT INTO navigation_items (label, href, display_order, is_visible, is_cta)
SELECT * FROM (VALUES
  ('Home', '/', 1, true, false),
  ('Services', '/treatments', 2, true, false),
  ('Our Clinic', '/about', 3, true, false),
  ('Dentists', '/doctors', 4, true, false),
  ('News', '/gallery', 5, true, false),
  ('Book Online', '/book', 6, true, true)
) AS v(label, href, display_order, is_visible, is_cta)
WHERE NOT EXISTS (SELECT 1 FROM navigation_items);

INSERT INTO homepage_sections (section_key, section_label, eyebrow, title, highlighted_text, description, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, background_style, display_order, is_visible)
SELECT * FROM (VALUES
  ('hero', 'Hero Section', NULL, 'Premium Implant Dentistry Clinic', NULL, 'From subtle enhancements to full reconstructions, we specialize in restoring healthy smiles with care that fits you.', 'Book Online', '/book', NULL, NULL, 'white', 1, true),
  ('intro', 'Clinic Introduction', 'About Our Clinic', 'Modern Multi-Speciality Dentistry', 'Built Around Your Comfort', 'Add your clinic introduction, experience highlights, and clinic photograph from the Homepage Section Manager.', 'Learn More', '/about', NULL, NULL, 'grey', 2, true),
  ('treatments', 'Dental Treatments', 'Our Treatments', 'Specialized Dental', 'Treatments & Care', 'Treatments added in the Treatment Manager appear here automatically.', 'View All Treatments', '/treatments', NULL, NULL, 'white', 3, true),
  ('benefits', 'Why Choose Us', 'Clinic Benefits', 'Why Patients Trust', 'MT Dental Clinic', 'Customize clinic benefits and feature cards in the Homepage Section Manager.', 'Book Consultation', '/book', NULL, NULL, 'lime_soft', 4, true),
  ('doctors', 'Our Specialists', 'Medical Team', 'Meet Our Dental', 'Specialists', 'Doctors added in the Doctor Manager appear here with direct booking buttons.', 'All Specialists', '/doctors', NULL, NULL, 'white', 5, true),
  ('gallery', 'Smile Gallery', 'Transformations & Clinic', 'Real Smiles &', 'Modern Facilities', 'Upload clinic photos, videos, and before-and-after pairs in Gallery & Media.', 'Explore Gallery', '/gallery', NULL, NULL, 'grey', 6, true),
  ('testimonials', 'Patient Reviews', 'Patient Stories', 'Trusted by', 'Our Patients', 'Verified patient reviews added in Testimonials appear here.', NULL, NULL, NULL, NULL, 'white', 7, true),
  ('cta', 'Appointment CTA', 'Ready to Visit?', 'Schedule Your Dental', 'Consultation Today', 'Book your visit online or connect directly with our clinic desk on WhatsApp.', 'Book Appointment', '/book', 'Chat on WhatsApp', '/contact', 'lime_soft', 8, true)
) AS v(section_key, section_label, eyebrow, title, highlighted_text, description, cta_primary_label, cta_primary_href, cta_secondary_label, cta_secondary_href, background_style, display_order, is_visible)
WHERE NOT EXISTS (SELECT 1 FROM homepage_sections);
