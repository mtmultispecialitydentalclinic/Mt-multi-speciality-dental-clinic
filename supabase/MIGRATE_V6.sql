-- MIGRATE_V6.sql: Doctor detail page fields (Education, Expertise, Services Offered, Certifications, LinkedIn)
-- Run this in Supabase SQL Editor.

ALTER TABLE public.doctors
  ADD COLUMN IF NOT EXISTS education TEXT,
  ADD COLUMN IF NOT EXISTS expertise TEXT,
  ADD COLUMN IF NOT EXISTS certifications JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS service_ids JSONB DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS linkedin_url TEXT;
