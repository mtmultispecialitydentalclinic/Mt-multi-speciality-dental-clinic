-- Run this in Supabase SQL Editor to allow marking 1 testimonial as Featured on Homepage
ALTER TABLE testimonials ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT false;

-- Mark the first existing testimonial as featured if none is marked yet
UPDATE testimonials
SET is_featured = true
WHERE id = (SELECT id FROM testimonials ORDER BY display_order ASC LIMIT 1)
  AND NOT EXISTS (SELECT 1 FROM testimonials WHERE is_featured = true);
