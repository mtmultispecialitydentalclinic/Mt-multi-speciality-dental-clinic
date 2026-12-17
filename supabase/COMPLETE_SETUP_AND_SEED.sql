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
-- MT Multi Speciality Dental Clinic — Complete Starter Seed Data (Editable in Admin Dashboard)
-- Run this AFTER running supabase/schema.sql in Supabase SQL Editor.
-- Every image, text, doctor, treatment, testimonial, and gallery item can be edited or replaced in /admin/dashboard.

-- 1. Update Homepage Sections with Starter Images & Copy
UPDATE homepage_sections SET
  title = 'Premium Implant Dentistry Clinic',
  description = 'From subtle enhancements to full reconstructions, we specialize in restoring healthy smiles with care that fits you.',
  image_url = '/images/demo/hero.jpg',
  cta_primary_label = 'Book Online',
  cta_primary_href = '/book',
  trust_text = '168 Reviews on Google',
  content_json = '{"review_rating":"4.8","review_count":"168 Reviews on Google","show_stars":true,"overlay_strength":"medium","focal_position":"object-right"}'::jsonb
WHERE section_key = 'hero';

UPDATE homepage_sections SET
  title = 'MT Multi Speciality Dental Clinic',
  description = 'is a restorative and multi-speciality dental practice built around implants, prosthetics, and full smile reconstruction for cases that demand specialization and precision.',
  image_url = '/images/demo/clinic-building.jpg',
  cta_primary_label = 'About Us',
  cta_primary_href = '/about',
  content_json = '{"stats":[{"label":"Years of experience","value":"20","suffix":"+"},{"label":"Happy patients treated","value":"2221","suffix":"+"},{"label":"Specialists on team","value":"6","suffix":"+"}],"highlights":["Specialist-led precision","Unhurried consultations","Full transparency"]}'::jsonb
WHERE section_key = 'intro';

UPDATE homepage_sections SET
  title = 'Expert Dental Treatments',
  description = 'Specialized dental care tailored to your comfort and long-term oral health.',
  cta_primary_label = 'All Services',
  cta_primary_href = '/treatments'
WHERE section_key = 'treatments';

UPDATE homepage_sections SET
  eyebrow = 'Top Multi-Speciality Dental Clinic',
  title = 'Why Patients Trust Us',
  description = 'Super clean clinic and a very friendly staff. The dentist took time to listen, offered options, and made sure I was comfortable the whole visit.',
  content_json = '{"features":[{"title":"Clear Plans, Clear Costs","description":"Transparent treatment options and honest timelines before we begin."},{"title":"Gentle, Anxiety-Free Care","description":"Calm, unhurried appointments built around your comfort."},{"title":"Premium Safe Materials","description":"Biocompatible implants, ceramics, and digital diagnostics."}]}'::jsonb
WHERE section_key = 'benefits';

UPDATE homepage_sections SET
  eyebrow = 'Our Team',
  title = 'Meet Our Dental Experts',
  cta_primary_label = 'Our Specialists',
  cta_primary_href = '/doctors'
WHERE section_key = 'doctors';

UPDATE homepage_sections SET
  eyebrow = 'Case Studies',
  title = 'Your Smile is Worth a 1000 Words',
  cta_primary_label = 'Explore Gallery',
  cta_primary_href = '/gallery'
WHERE section_key = 'gallery';

UPDATE homepage_sections SET
  title = 'We''ll give you a reason to smile more. Sign up today.',
  image_url = '/images/demo/cta-inspection.jpg',
  cta_primary_label = 'Book Online',
  cta_primary_href = '/book'
WHERE section_key = 'cta';

-- Seed "How We Work" section for Our Clinic (/about) page (editable in Admin -> Homepage Sections)
INSERT INTO homepage_sections (section_key, section_label, eyebrow, title, description, background_style, content_json, display_order, is_visible)
VALUES (
  'about_how_we_work',
  'Our Clinic — How We Work',
  'How We Work',
  'What Sets Us Apart',
  'Three clinical standards that guide every consultation and procedure.',
  'white',
  '{"steps":[{"step":"01 - GUARANTEED DIAGNOSTICS","title":"Diagnosis Before Decisions","description":"No treatment starts without a full picture. Every patient goes through thorough digital imaging and a clinical evaluation before anything is recommended.","bullets":["Full 3D cone beam imaging on every case","Multi-specialist review before any plan is presented","Digital smile previews so you see the result upfront"]},{"step":"02 - BEST EXPERTS IN THE REGION","title":"One Team in One Building","description":"Complex dental care gets better outcomes when specialists collaborate directly under one roof instead of across scattered referrals.","bullets":["Coordinated implant, prosthetic, and aesthetic care","Dedicated specialist for each phase","Consistent clinical follow-up"]},{"step":"03 - FULL TRANSPARENCY","title":"No Hidden Costs, No Surprises","description":"Every option, timeline, and investment is explained clearly before we begin so you feel confident at every step.","bullets":["Clear written treatment plans","Honest timelines and expectations","Unhurried Q&A before any procedure"]}]}'::jsonb,
  9,
  true
)
ON CONFLICT (section_key) DO UPDATE SET
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content_json = EXCLUDED.content_json;

-- 2. Seed 6 Treatments (Editable & Deletable in Admin -> Treatments)
INSERT INTO treatments (name, slug, short_description, detailed_description, image_url, duration_text, display_order, is_active)
VALUES
  ('Dental Implants', 'dental-implants', 'Single tooth implants, full-arch restoration, All-on-4, immediate-load implants, and implant-supported bridges.', 'Our implantology specialists use 3D CBCT digital planning and biocompatible titanium or zirconia implants to restore missing teeth with natural function and aesthetics.', '/images/demo/treatment-implants.jpg', '60–90 mins', 1, true),
  ('Dental Veneers', 'dental-veneers', 'Porcelain veneers, composite veneers, smile makeovers, shade matching, and digital smile previews.', 'Ultra-thin custom porcelain and composite veneers crafted to refine tooth shape, shade, and symmetry while preserving natural enamel.', '/images/demo/treatment-veneers.jpg', '45–60 mins', 2, true),
  ('Dental Prosthetics', 'dental-prosthetics', 'Crowns, bridges, full and partial dentures, overdentures, and implant-supported prosthetics.', 'Precision-milled ceramic crowns, bridges, and custom prosthetics engineered for balanced bite comfort and long-term durability.', '/images/demo/treatment-prosthetics.jpg', '45 mins', 3, true),
  ('Dental Treatment', 'dental-treatment', 'Fillings, root canals, extractions, decay removal, and emergency pain relief.', 'Gentle restorative dentistry including painless rotary endodontics, tooth-colored composite fillings, and same-day emergency care.', '/images/demo/treatment-dental.jpg', '30–60 mins', 4, true),
  ('Teeth Whitening', 'teeth-whitening', 'In-clinic bleaching, take-home whitening kits, shade guide matching, and maintenance touch-ups.', 'Enamel-safe clinical whitening protocols designed to lift deep stains several shades in a single comfortable visit.', '/images/demo/treatment-whitening.jpg', '45 mins', 5, true),
  ('Dental Hygiene', 'dental-hygiene', 'Professional cleanings, plaque and tartar removal, gum health checks, and preventive care plans.', 'Ultrasonic scaling, airflow polishing, and comprehensive periodontal screenings to keep gums and teeth healthy year-round.', '/images/demo/treatment-hygiene.jpg', '30–40 mins', 6, true)
ON CONFLICT (slug) DO NOTHING;

-- 3. Seed 6 Doctors (Editable & Deletable in Admin -> Doctors)
INSERT INTO doctors (name, slug, qualification, specialization, bio, experience_years, image_url, available_days, available_hours, whatsapp_enabled, display_order, is_active)
VALUES
  ('Dr. Tracy Willow', 'dr-tracy-willow', 'MDS Oral & Maxillofacial Surgery', 'Oral Surgeon | Clinic Founder', 'Specializes in complex full-arch reconstructions, bone grafting, and guided implant surgery with over 18 years of clinical leadership.', 18, '/images/demo/doctor-1.jpg', 'Mon – Sat', '09:30 AM – 06:00 PM', true, 1, true),
  ('Dr. Michael Reynolds', 'dr-michael-reynolds', 'MDS Prosthodontics & Implantology', 'Implantologist', 'Focused on single-tooth and All-on-4 dental implants, digital smile design, and precision implant prosthetics.', 14, '/images/demo/doctor-2.jpg', 'Mon – Fri', '10:00 AM – 06:30 PM', true, 2, true),
  ('Dr. Aaron Hayes', 'dr-aaron-hayes', 'MDS Conservative Dentistry', 'Restorative Specialist', 'Expert in microscopic root canal therapy, minimally invasive fillings, and ceramic restorations.', 11, '/images/demo/doctor-3.jpg', 'Mon – Sat', '10:00 AM – 07:00 PM', true, 3, true),
  ('Dr. Emily Carter', 'dr-emily-carter', 'MDS Aesthetic & Cosmetic Dentistry', 'Cosmetic Dentist', 'Known for ultra-natural porcelain veneers, shade matching, and conservative smile makeovers.', 9, '/images/demo/doctor-4.jpg', 'Tue – Sat', '09:30 AM – 05:30 PM', true, 4, true),
  ('Dr. James Mitchell', 'dr-james-mitchell', 'MDS Prosthodontics', 'Prosthodontist', 'Designs precision crowns, bridges, and full-mouth rehabilitations tailored for long-term bite harmony.', 12, '/images/demo/doctor-5.jpg', 'Mon – Fri', '10:30 AM – 06:00 PM', true, 5, true),
  ('Dr. Lauren Parker', 'dr-lauren-parker', 'BDS, Preventive & Periodontal Care', 'Preventive & Hygiene Lead', 'Dedicated to gentle periodontal maintenance, ultrasonic hygiene, and patient comfort.', 8, '/images/demo/doctor-6.jpg', 'Mon – Sat', '09:00 AM – 05:00 PM', true, 6, true)
ON CONFLICT (slug) DO NOTHING;

-- 4. Seed Gallery Before/After Case Studies (Editable in Admin -> Gallery & Media)
INSERT INTO gallery_items (title, category, media_type, before_image_url, after_image_url, description, display_order, is_visible)
SELECT * FROM (VALUES
  ('Roberto, 34 — Porcelain Veneers', 'Porcelain Veneers', 'before_after', '/images/demo/ba-1-before.jpg', '/images/demo/ba-1-after.jpg', 'Full upper arch porcelain veneer smile makeover.', 1, true),
  ('Margaret, 61 — Dental Implants', 'Dental Implants', 'before_after', '/images/demo/ba-2-before.jpg', '/images/demo/ba-2-after.jpg', 'Implant-supported restoration for natural chewing comfort.', 2, true),
  ('Walter, 56 — Ceramic Crowns', 'Crowns', 'before_after', '/images/demo/ba-3-before.jpg', '/images/demo/ba-3-after.jpg', 'Custom shade-matched ceramic crowns and bite restoration.', 3, true)
) AS v(title, category, media_type, before_image_url, after_image_url, description, display_order, is_visible)
WHERE NOT EXISTS (SELECT 1 FROM gallery_items);

-- 5. Seed Testimonials (Editable in Admin -> Testimonials)
INSERT INTO testimonials (patient_name, patient_photo_url, review_content, rating, treatment_name, display_order, is_visible)
SELECT * FROM (VALUES
  ('Sara, 57', '/images/demo/testimonial-sara.jpg', 'Super clean clinic and a very friendly staff. The dentist took time to listen, offered options, and made sure I was comfortable the whole visit.', 5, 'Dental Implants', 1, true),
  ('Roberto, 34', NULL, 'They didn''t rush anything. Every option was explained clearly, and the results speak for themselves.', 5, 'Porcelain Veneers', 2, true),
  ('Margaret, 61', NULL, 'From the first 3D scan to my final crown, the team made me feel completely cared for.', 5, 'Dental Prosthetics', 3, true)
) AS v(patient_name, patient_photo_url, review_content, rating, treatment_name, display_order, is_visible)
WHERE NOT EXISTS (SELECT 1 FROM testimonials);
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
