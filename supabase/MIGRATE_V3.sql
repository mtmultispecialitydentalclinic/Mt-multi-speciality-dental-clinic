-- Run this in Supabase SQL Editor to add quick-info fields to treatments for /services/[slug]
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS price_range TEXT;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS recovery_time TEXT;
ALTER TABLE treatments ADD COLUMN IF NOT EXISTS insurance_info TEXT;
