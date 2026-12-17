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
