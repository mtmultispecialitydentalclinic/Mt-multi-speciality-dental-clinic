-- Run this in Supabase SQL Editor to make the top banner images for /dentists and /book editable in Admin -> Homepage Sections
INSERT INTO homepage_sections (section_key, section_label, eyebrow, title, image_url, background_style, display_order, is_visible)
VALUES
  ('dentists_hero', 'Our Dentists — Top Banner', 'Our Dentists', 'Meet The Team That Shapes Smiles', '/images/demo/hero.jpg', 'white', 10, true),
  ('book_hero', 'Book Online — Top Banner', 'Book Online', 'Book Online', '/images/demo/hero.jpg', 'white', 11, true)
ON CONFLICT (section_key) DO NOTHING;
