-- Run this in Supabase SQL Editor to populate rich Benefits, Ideal Candidate, Process Overview, Pricing,
-- Treatment Time, Price Range, Recovery Time, and Insurance for all 6 services (editable in Admin -> Services).

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/hero.jpg'),
  duration_text = '2–3 visits',
  price_range = '₹25,000 – ₹45,000',
  recovery_time = 'Approx. 1 week',
  insurance_info = 'EMI & major plans accepted',
  benefits = '[
    {"title":"Permanent & Natural Feel","description":"Functions and looks just like your natural tooth root and crown."},
    {"title":"Preserves Jawbone Health","description":"Prevents bone loss and keeps facial contours intact."},
    {"title":"No Adhesives or Slippage","description":"Eat and speak with complete confidence without removable plates."},
    {"title":"Long-Term Reliability","description":"Built with medical-grade titanium and custom ceramic crowns."}
  ]'::jsonb,
  ideal_candidate = '[
    "Adults with single or multiple missing teeth",
    "Patients seeking a fixed alternative to removable dentures",
    "Adequate jawbone density (or suitable for bone grafting)",
    "Good general oral hygiene and healthy gums"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Consultation & 3D Digital Scan","description":"Comprehensive clinical exam and 3D CBCT scan to map bone volume and nerve pathways."},
    {"step":"02","title":"Guided Implant Placement","description":"Gentle titanium implant placement under local anesthesia with minimal discomfort."},
    {"step":"03","title":"Healing & Integration","description":"Natural osseointegration period while wearing a comfortable provisional restoration."},
    {"step":"04","title":"Final Ceramic Crown","description":"Custom shade-matched crown attached for a seamless, lasting smile."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"3D CBCT Scan & Implant Consultation","price":"Complimentary","note":"Includes digital treatment plan"},
    {"item":"Single Tooth Implant (Titanium)","price":"₹25,000","note":"Implant fixture placement"},
    {"item":"Custom Zirconia / Ceramic Crown","price":"₹12,000","note":"Shade-matched final restoration"}
  ]'::jsonb
WHERE slug = 'dental-implants';

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/testimonial-sara.jpg'),
  duration_text = '2 visits',
  price_range = '₹12,000 – ₹22,000 / tooth',
  recovery_time = 'Immediate',
  insurance_info = 'Cosmetic EMI available',
  benefits = '[
    {"title":"Ultra-Thin Porcelain","description":"Minimal enamel preparation with lifelike translucency."},
    {"title":"Stain-Resistant Finish","description":"Resists coffee, tea, and everyday staining."},
    {"title":"Digital Smile Preview","description":"Preview your new smile symmetry before final bonding."}
  ]'::jsonb,
  ideal_candidate = '[
    "Chipped, worn, or unevenly spaced front teeth",
    "Deep discoloration unresponsive to whitening",
    "Healthy enamel and gum foundation"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Smile Design & Shade Selection","description":"Digital photos and shade mapping tailored to your facial proportions."},
    {"step":"02","title":"Minimal Preparation & Scan","description":"Gentle enamel shaping and precise digital impression."},
    {"step":"03","title":"Precision Bonding","description":"Custom porcelain veneers bonded for an instant smile transformation."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"Digital Smile Design Preview","price":"₹2,500","note":"Credited toward veneer treatment"},
    {"item":"Composite Veneer (per tooth)","price":"₹8,500","note":"Single-visit aesthetic bonding"},
    {"item":"Porcelain E-max Veneer (per tooth)","price":"₹16,000","note":"Lab-crafted ceramic veneer"}
  ]'::jsonb
WHERE slug = 'dental-veneers';

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/cta-inspection.jpg'),
  duration_text = '2–3 visits',
  price_range = '₹8,000 – ₹35,000',
  recovery_time = '1–2 days',
  insurance_info = 'Major plans accepted',
  benefits = '[
    {"title":"Restored Chewing Balance","description":"Custom-milled crowns and bridges restore natural bite force."},
    {"title":"Metal-Free Zirconia Options","description":"Biocompatible ceramics with zero dark gum lines."}
  ]'::jsonb,
  ideal_candidate = '[
    "Weakened or root-canal treated teeth needing crown protection",
    "Missing teeth suited for bridges or overdentures"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Bite Assessment & Digital Scan","description":"3D intraoral scan replaces messy traditional trays."},
    {"step":"02","title":"Custom Lab Fabrication","description":"Precision-milled zirconia or ceramic prosthesis."},
    {"step":"03","title":"Fit & Bite Calibration","description":"Final cementation and comfort check."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"Zirconia Crown","price":"₹10,000","note":"High-strength metal-free crown"},
    {"item":"Ceramic Bridge (per unit)","price":"₹9,500","note":"Custom shade matched"}
  ]'::jsonb
WHERE slug = 'dental-prosthetics';

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/hero.jpg'),
  duration_text = '1 visit (30–60 mins)',
  price_range = '₹1,500 – ₹7,500',
  recovery_time = 'Same day',
  insurance_info = 'Most plans accepted',
  benefits = '[
    {"title":"Painless Rotary Endodontics","description":"Modern anesthesia and rotary instruments for calm root canal care."},
    {"title":"Tooth-Colored Fillings","description":"Invisible composite restorations matched to your tooth shade."}
  ]'::jsonb,
  ideal_candidate = '[
    "Patients experiencing toothache, sensitivity, or decay",
    "Broken or cracked fillings needing gentle repair"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Digital X-Ray & Diagnosis","description":"Pinpoint decay or nerve inflammation accurately."},
    {"step":"02","title":"Gentle Restorative Care","description":"Comfortable decay removal, filling, or root canal therapy."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"Composite Tooth-Colored Filling","price":"₹1,800","note":"Single-visit restoration"},
    {"item":"Single-Sitting Root Canal","price":"₹5,500","note":"Includes digital X-rays"}
  ]'::jsonb
WHERE slug = 'dental-treatment';

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/testimonial-sara.jpg'),
  duration_text = '45 mins',
  price_range = '₹6,000 – ₹12,000',
  recovery_time = 'Immediate',
  insurance_info = 'Self-pay package',
  benefits = '[
    {"title":"Up to 6 Shades Brighter","description":"Noticeable brightening in a single 45-minute clinic session."},
    {"title":"Enamel-Safe Desensitizing Gel","description":"Formulated to minimize post-treatment sensitivity."}
  ]'::jsonb,
  ideal_candidate = '[
    "Adults with coffee, tea, or age-related surface staining",
    "Patients preparing for weddings, photos, or special events"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Shade Assessment & Gum Protection","description":"Protective barrier applied to keep gums comfortable."},
    {"step":"02","title":"Clinical Whitening Cycles","description":"Activated whitening gel applied in gentle 15-minute cycles."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"In-Clinic Laser / LED Whitening","price":"₹8,500","note":"Includes desensitizing polish"},
    {"item":"Take-Home Whitening Kit","price":"₹5,500","note":"Custom trays + gel"}
  ]'::jsonb
WHERE slug = 'teeth-whitening';

UPDATE treatments SET
  banner_image_url = COALESCE(banner_image_url, '/images/demo/clinic-building.jpg'),
  duration_text = '30–40 mins',
  price_range = '₹1,200 – ₹2,500',
  recovery_time = 'Immediate',
  insurance_info = 'Preventive care covered',
  benefits = '[
    {"title":"Ultrasonic Plaque & Tartar Removal","description":"Gentle vibration scaling with warm water comfort."},
    {"title":"Gum Health Screening","description":"Early detection of gingivitis and periodontal pockets."}
  ]'::jsonb,
  ideal_candidate = '[
    "Recommended every 6 months for all adults and teens",
    "Patients with bleeding gums or stubborn coffee/tea stains"
  ]'::jsonb,
  process_overview = '[
    {"step":"01","title":"Periodontal Check","description":"Comprehensive gum and enamel health screening."},
    {"step":"02","title":"Ultrasonic Scaling & Polish","description":"Deep cleaning followed by airflow stain polishing."}
  ]'::jsonb,
  pricing_info = '[
    {"item":"Ultrasonic Scaling & Polishing","price":"₹1,500","note":"Complete preventive cleaning"}
  ]'::jsonb
WHERE slug = 'dental-hygiene';
