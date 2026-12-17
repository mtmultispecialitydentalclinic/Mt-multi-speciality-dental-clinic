-- Run this in Supabase SQL Editor to add the new columns for:
-- 1. Doctors show_on_home (show only 3 ticked doctors on homepage)
-- 2. Treatments separate banner_image_url + Benefits, Ideal Candidate, Process Overview, Pricing
-- 3. Website Settings google_maps_embed_url
-- 4. Exact Dentix navigation URLs (/services, /our-clinic, /dentists, /news, /book)

ALTER TABLE doctors ADD COLUMN IF NOT EXISTS show_on_home BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE treatments ADD COLUMN IF NOT EXISTS banner_image_url TEXT;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS banner_image_public_id TEXT;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS benefits JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS ideal_candidate JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS process_overview JSONB NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS pricing_info JSONB NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE website_settings ADD COLUMN IF NOT EXISTS google_maps_embed_url TEXT;

UPDATE navigation_items SET href = '/services' WHERE href = '/treatments';
UPDATE navigation_items SET href = '/our-clinic' WHERE href = '/about';
UPDATE navigation_items SET href = '/dentists' WHERE href = '/doctors';
UPDATE navigation_items SET href = '/news' WHERE href = '/gallery';
