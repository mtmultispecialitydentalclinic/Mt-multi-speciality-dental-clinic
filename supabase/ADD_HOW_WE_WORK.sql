-- Run this in Supabase SQL Editor to add the "How We Work" (What Sets Us Apart) section with 4 editable steps.
INSERT INTO homepage_sections (section_key, section_label, eyebrow, title, description, background_style, content_json, display_order, is_visible)
VALUES (
  'about_how_we_work',
  'Our Clinic — How We Work',
  'How We Work',
  'What Sets Us Apart',
  'Clinical standards that guide every consultation and procedure.',
  'white',
  '{
    "steps": [
      {
        "step": "01 - GUARANTEED DIAGNOSTICS",
        "title": "Diagnosis Before Decisions",
        "description": "No treatment starts without a full picture. Every patient goes through 3D CBCT scans, intraoral imaging, and a clinical evaluation by the relevant specialists before anything is recommended.",
        "image_url": "/images/demo/cta-inspection.jpg",
        "bullets": [
          "Full 3D cone beam imaging on every case",
          "Multi-specialist review before any plan is presented",
          "Digital smile previews so you see the result upfront"
        ]
      },
      {
        "step": "02 - BEST EXPERTS IN THE REGION",
        "title": "One Team in One Building",
        "description": "Complex dental care gets better outcomes when specialists collaborate directly under one roof instead of across scattered referrals.",
        "image_url": "/images/demo/hero.jpg",
        "bullets": [
          "Coordinated implant, prosthetic, and aesthetic care",
          "Dedicated specialist for each treatment phase",
          "Consistent post-treatment follow-up"
        ]
      },
      {
        "step": "03 - FULL TRANSPARENCY",
        "title": "No Hidden Costs, No Surprises",
        "description": "Every option, timeline, and investment is explained clearly before we begin so you feel confident at every step.",
        "image_url": "/images/demo/clinic-building.jpg",
        "bullets": [
          "Clear written treatment plans",
          "Honest timelines and expectations",
          "Unhurried Q&A before any procedure"
        ]
      },
      {
        "step": "04 - LASTING AFTERCARE",
        "title": "Long-Term Follow-Up & Hygiene",
        "description": "Your care continues long after your restoration is placed, with structured hygiene checkups and preventive maintenance.",
        "image_url": "/images/demo/treatment-hygiene.jpg",
        "bullets": [
          "Scheduled preventive checkups",
          "Direct WhatsApp care desk support",
          "Tailored home-care guidance"
        ]
      }
    ]
  }'::jsonb,
  9,
  true
)
ON CONFLICT (section_key) DO UPDATE SET
  section_label = EXCLUDED.section_label,
  eyebrow = EXCLUDED.eyebrow,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  content_json = EXCLUDED.content_json,
  is_visible = true;
