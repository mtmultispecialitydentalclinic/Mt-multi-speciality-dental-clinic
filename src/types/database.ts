export type BackgroundStyle = "white" | "grey" | "charcoal" | "lime_soft";

export interface WebsiteSettings {
  id: string;
  clinic_name: string;
  tagline: string | null;
  logo_url: string | null;
  logo_public_id: string | null;
  favicon_url: string | null;
  favicon_public_id: string | null;
  primary_phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
  google_maps_url: string | null;
  google_maps_embed_url?: string | null;
  opening_hours: string | null;
  social_links: Record<string, string>;
  seo_title: string;
  seo_description: string;
  footer_description: string | null;
  copyright_text: string | null;
}

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  display_order: number;
  is_visible: boolean;
  is_cta: boolean;
}

export interface HomepageSection {
  id: string;
  section_key: string;
  section_label: string;
  eyebrow: string | null;
  title: string | null;
  highlighted_text: string | null;
  description: string | null;
  image_url: string | null;
  image_public_id: string | null;
  secondary_image_url: string | null;
  secondary_image_public_id: string | null;
  cta_primary_label: string | null;
  cta_primary_href: string | null;
  cta_secondary_label: string | null;
  cta_secondary_href: string | null;
  trust_text: string | null;
  show_trust_indicator: boolean;
  show_primary_cta: boolean;
  show_secondary_cta: boolean;
  background_style: BackgroundStyle;
  content_json: {
    stats?: Array<{ label: string; value: string; suffix?: string }>;
    features?: Array<{ title: string; description: string; icon?: string }>;
    highlights?: string[];
    [key: string]: unknown;
  };
  display_order: number;
  is_visible: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialization: string;
  bio: string | null;
  experience_years: number;
  education?: string | null;
  expertise?: string | null;
  certifications?: Array<{ prefix: string; description: string }>;
  service_ids?: string[];
  linkedin_url?: string | null;
  image_url: string | null;
  image_public_id: string | null;
  available_days: string | null;
  available_hours: string | null;
  whatsapp_enabled: boolean;
  show_on_home?: boolean;
  display_order: number;
  is_active: boolean;
}

export interface Treatment {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  detailed_description: string | null;
  icon_name: string | null;
  image_url: string | null;
  image_public_id: string | null;
  banner_image_url?: string | null;
  banner_image_public_id?: string | null;
  benefits?: Array<{ title: string; description: string }>;
  ideal_candidate?: string[];
  process_overview?: Array<{ step: string; title: string; description: string }>;
  pricing_info?: Array<{ item: string; price: string; note?: string }>;
  duration_text: string | null;
  price_range?: string | null;
  recovery_time?: string | null;
  insurance_info?: string | null;
  display_order: number;
  is_active: boolean;
}

export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  patient_name: string;
  patient_phone: string;
  treatment_id: string | null;
  doctor_id: string | null;
  treatment_name_snapshot: string | null;
  doctor_name_snapshot: string | null;
  preferred_date: string;
  preferred_time: string;
  message: string | null;
  status: AppointmentStatus;
  whatsapp_sent: boolean;
  created_at: string;
}

export interface Testimonial {
  id: string;
  patient_name: string;
  patient_photo_url: string | null;
  patient_photo_public_id: string | null;
  review_content: string;
  rating: number;
  treatment_name: string | null;
  is_featured?: boolean;
  display_order: number;
  is_visible: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  media_type: "image" | "video" | "before_after";
  media_url: string | null;
  media_public_id: string | null;
  before_image_url: string | null;
  before_image_public_id: string | null;
  after_image_url: string | null;
  after_image_public_id: string | null;
  description: string | null;
  display_order: number;
  is_visible: boolean;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  image_public_id: string | null;
  author_name: string | null;
  read_time: string | null;
  is_featured: boolean;
  display_order: number;
  is_published: boolean;
  created_at?: string;
}

export interface WhatsAppSettings {
  id: string;
  whatsapp_number: string | null;
  is_enabled: boolean;
  cta_label: string;
  default_appointment_message: string;
  confirmation_message: string;
  cloud_api_enabled: boolean;
  default_template_name: string | null;
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  category: string;
  language_code: string;
  body_preview: string;
  variables: string[];
  meta_status: "APPROVED" | "PENDING" | "REJECTED";
  is_active: boolean;
}

export interface MediaAsset {
  id: string;
  title: string | null;
  folder: string;
  resource_type: "image" | "video";
  url: string;
  public_id: string;
  width: number | null;
  height: number | null;
  bytes: number | null;
  format: string | null;
  created_at: string;
}
