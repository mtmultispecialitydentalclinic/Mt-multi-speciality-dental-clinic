-- MIGRATE_V7_NEWS.sql: Dedicated News Articles table + 3 initial Dental World News articles
-- Run this in Supabase SQL Editor.

CREATE TABLE IF NOT EXISTS public.news_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL DEFAULT 'Dental Care',
  excerpt TEXT,
  content TEXT,
  image_url TEXT,
  image_public_id TEXT,
  author_name TEXT,
  read_time TEXT DEFAULT '5 min read',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  display_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read published news" ON public.news_articles;
CREATE POLICY "Public read published news"
  ON public.news_articles
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins manage news" ON public.news_articles;
CREATE POLICY "Admins manage news"
  ON public.news_articles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.admin_users au
      WHERE au.id = auth.uid() AND au.is_active = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.admin_users au
      WHERE au.id = auth.uid() AND au.is_active = true
    )
  );

GRANT SELECT ON public.news_articles TO anon, authenticated;
GRANT ALL ON public.news_articles TO authenticated, service_role;

-- Seed 3 initial Dental World News articles (editable/deletable anytime in Admin -> News)
INSERT INTO public.news_articles (
  title,
  slug,
  category,
  excerpt,
  content,
  image_url,
  author_name,
  read_time,
  is_featured,
  display_order,
  is_published
)
VALUES
(
  'Clear Aligner Workflows Explained: From Scan to Full Delivery',
  'clear-aligner-workflows-explained',
  'Dental Implants',
  'How scans support aligner workflows: initial records, planning, progress scans, retainers, and a smooth team process from consult to delivery.',
  E'Modern digital dentistry has transformed how orthodontic and restorative cases are planned from day one. Rather than relying on uncomfortable putty trays, 3D intraoral scanning captures accurate arch geometry in minutes.\n\n## Initial Consultation & Digital Records\nEvery successful case begins with comprehensive diagnostic records: high-resolution intraoral scans, facial photography, and 3D imaging where needed. Patients can preview projected tooth movement before treatment begins.\n\n## Precision Planning & Delivery\nOnce the digital setup is approved, aligner trays or restorative guides are fabricated with micron-level precision. Scheduled check-ins track progress against the digital plan, ensuring predictable results and comfortable retention.',
  'https://framerusercontent.com/images/iqS7AATzNSeJujlRp4pDscCaaVE.jpg?scale-down-to=1024&width=1500&height=1293',
  'Clinic Editorial Team',
  '6 min read',
  true,
  1,
  true
),
(
  'Digital Impressions vs Traditional Impressions Explained in 5min',
  'digital-impressions-vs-traditional-impressions',
  'Dental Implants',
  'This article breaks down how scanning changes daily clinic operations compared to trays: what happens before, during, and after the appointment.',
  E'Traditional dental impressions have served dentistry for decades, yet patients often remember them for gagging, messy putty, and long setting times. Optical intraoral scanning replaces physical trays with a compact wand that captures thousands of frames per second.\n\n## Chairside Comfort & Accuracy\nPatients breathe and swallow naturally throughout the scan, and clinicians can immediately zoom in on preparation margins on screen. If a small area needs refinement, only that localized zone is rescanned.\n\n## Faster Lab Turnaround\nDigital STL and PLY files reach the dental laboratory instantly, eliminating shipping delays and reducing crown or implant prosthesis remakes.',
  'https://framerusercontent.com/images/nISOTOZoxDyHJIYMLhdmKBxlsiU.jpg?scale-down-to=1024&width=1536&height=1024',
  'Clinic Editorial Team',
  '5 min read',
  false,
  2,
  true
),
(
  'A Practical Guide to Scanning for Dental Crowns & Bridges',
  'a-practical-guide-to-scanning-for-crowns',
  'Dental Implants',
  'Step-by-step scanning technique for restorative cases, margin capture checks, bite registration, refinements, and a clean lab-ready handoff.',
  E'Achieving a seamless crown or bridge fit starts with clean soft-tissue management and systematic optical scanning. When margins are clearly exposed and dry, digital scanners capture crisp finish lines.\n\n## Margin Capture & Bite Registration\nClinicians verify occlusal clearance in real time using digital color maps before the patient leaves the chair. Accurate virtual bite registration ensures minimal chairside adjustment at delivery.\n\n## Predictable Restorative Outcomes\nCombined with biocompatible zirconia and layered ceramics, digital restorative workflows deliver natural aesthetics and long-term bite stability.',
  'https://framerusercontent.com/images/scVNNX1QWubiC5rajmCduc5HC4.jpg?scale-down-to=1024&width=1224&height=816',
  'Clinic Editorial Team',
  '7 min read',
  false,
  3,
  true
)
ON CONFLICT (slug) DO NOTHING;
