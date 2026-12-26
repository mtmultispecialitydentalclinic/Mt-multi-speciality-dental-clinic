import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { createPublicSupabase } from "@/lib/supabase/server";
import { DEFAULT_WHATSAPP_BOOKING_TEMPLATE } from "@/lib/whatsapp";
import type {
  Doctor,
  GalleryItem,
  HomepageSection,
  NavigationItem,
  NewsArticle,
  Testimonial,
  Treatment,
  WebsiteSettings,
  WhatsAppSettings,
} from "@/types/database";

const DEFAULT_SETTINGS: WebsiteSettings = {
  id: "default",
  clinic_name: "MT Multi Speciality Dental Clinic",
  tagline: "Precision Multi-Speciality Dental Care",
  logo_url: "/images/mt-logo.png",
  logo_public_id: null,
  favicon_url: null,
  favicon_public_id: null,
  primary_phone: null,
  whatsapp_number: null,
  email: null,
  address: null,
  google_maps_url: null,
  google_maps_embed_url: null,
  opening_hours: null,
  social_links: {},
  seo_title: "MT Multi Speciality Dental Clinic | Advanced Dental Care",
  seo_description:
    "Book appointments with experienced dental specialists at MT Multi Speciality Dental Clinic.",
  footer_description:
    "Restorative, implant, cosmetic, and multi-speciality dental care tailored to your comfort.",
  copyright_text: "© MT Multi Speciality Dental Clinic. All rights reserved.",
};

const DEFAULT_NAV: NavigationItem[] = [
  { id: "nav-1", label: "Home", href: "/", display_order: 1, is_visible: true, is_cta: false },
  { id: "nav-2", label: "Services", href: "/services", display_order: 2, is_visible: true, is_cta: false },
  { id: "nav-3", label: "Our Clinic", href: "/our-clinic", display_order: 3, is_visible: true, is_cta: false },
  { id: "nav-4", label: "Dentists", href: "/dentists", display_order: 4, is_visible: true, is_cta: false },
  { id: "nav-5", label: "News", href: "/news", display_order: 5, is_visible: true, is_cta: false },
  { id: "nav-6", label: "Book Online", href: "/book", display_order: 6, is_visible: true, is_cta: true },
];

const DEFAULT_SECTIONS: HomepageSection[] = [
  {
    id: "sec-hero",
    section_key: "hero",
    section_label: "Hero Section",
    eyebrow: null,
    title: "Premium Implant Dentistry Clinic",
    highlighted_text: null,
    description:
      "From subtle enhancements to full reconstructions, we specialize in restoring healthy smiles with care that fits you.",
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "Book Online",
    cta_primary_href: "/book",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: "Reviews on Google",
    show_trust_indicator: true,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "white",
    content_json: {
      review_rating: "5.0",
      review_count: "Reviews on Google",
      show_stars: true,
      overlay_strength: "medium",
      focal_position: "object-right",
    },
    display_order: 1,
    is_visible: true,
  },
  {
    id: "sec-intro",
    section_key: "intro",
    section_label: "Clinic Introduction",
    eyebrow: "About Our Clinic",
    title: "MT Multi Speciality Dental Clinic",
    highlighted_text: null,
    description:
      "is a restorative dental practice built around implants, prosthetics, and full smile reconstruction for cases that demand specialization and surgical precision.",
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "About Us",
    cta_primary_href: "/about",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: true,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "grey",
    content_json: {},
    display_order: 2,
    is_visible: true,
  },
  {
    id: "sec-treatments",
    section_key: "treatments",
    section_label: "Dental Treatments",
    eyebrow: "Our Treatments",
    title: "Expert Dental Treatments",
    highlighted_text: null,
    description: "Specialized dental care tailored to your comfort and long-term oral health.",
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "All Services",
    cta_primary_href: "/treatments",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "white",
    content_json: {},
    display_order: 3,
    is_visible: true,
  },
  {
    id: "sec-benefits",
    section_key: "benefits",
    section_label: "Why Choose Us",
    eyebrow: "Top Multi-Speciality Dental Clinic",
    title: "Why Patients Trust Us",
    highlighted_text: null,
    description:
      "Add patient reviews and clinic benefits in Admin → Homepage Sections & Testimonials.",
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "Book Online",
    cta_primary_href: "/book",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "lime_soft",
    content_json: {},
    display_order: 4,
    is_visible: true,
  },
  {
    id: "sec-doctors",
    section_key: "doctors",
    section_label: "Our Specialists",
    eyebrow: "Our Team",
    title: "Meet Our Dental Experts",
    highlighted_text: null,
    description: null,
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "Our Specialists",
    cta_primary_href: "/doctors",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "white",
    content_json: {},
    display_order: 5,
    is_visible: true,
  },
  {
    id: "sec-gallery",
    section_key: "gallery",
    section_label: "Smile Gallery",
    eyebrow: "Case Studies",
    title: "Your Smile is Worth a 1000 Words",
    highlighted_text: null,
    description: null,
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "Explore Gallery",
    cta_primary_href: "/gallery",
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: true,
    show_secondary_cta: false,
    background_style: "grey",
    content_json: {},
    display_order: 6,
    is_visible: true,
  },
  {
    id: "sec-testimonials",
    section_key: "testimonials",
    section_label: "Patient Reviews",
    eyebrow: "Patient Stories",
    title: "Trusted by Our Patients",
    highlighted_text: null,
    description: null,
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: null,
    cta_primary_href: null,
    cta_secondary_label: null,
    cta_secondary_href: null,
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: false,
    show_secondary_cta: false,
    background_style: "white",
    content_json: {},
    display_order: 7,
    is_visible: true,
  },
  {
    id: "sec-cta",
    section_key: "cta",
    section_label: "Appointment CTA",
    eyebrow: "Ready to Visit?",
    title: "We'll give you a reason to smile more. Sign up today.",
    highlighted_text: null,
    description: "Book your visit online or connect directly with our clinic desk on WhatsApp.",
    image_url: null,
    image_public_id: null,
    secondary_image_url: null,
    secondary_image_public_id: null,
    cta_primary_label: "Book Online",
    cta_primary_href: "/book",
    cta_secondary_label: "Chat on WhatsApp",
    cta_secondary_href: "/contact",
    trust_text: null,
    show_trust_indicator: false,
    show_primary_cta: true,
    show_secondary_cta: true,
    background_style: "lime_soft",
    content_json: {},
    display_order: 8,
    is_visible: true,
  },
];

const DEFAULT_WHATSAPP: WhatsAppSettings = {
  id: "default",
  whatsapp_number: null,
  is_enabled: true,
  cta_label: "Book via WhatsApp",
  default_appointment_message: DEFAULT_WHATSAPP_BOOKING_TEMPLATE,
  confirmation_message:
    "Hello {{patient_name}}, your appointment at {{clinic_name}} with {{doctor_name}} for {{treatment_name}} on {{appointment_date}} at {{appointment_time}} is confirmed.",
  cloud_api_enabled: false,
  default_template_name: null,
};

async function fetchPublicSiteDataCached() {
  "use cache";
  cacheTag("public-site-data");
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  const supabase = createPublicSupabase();

  if (!supabase) {
    return {
      settings: DEFAULT_SETTINGS,
      navigation: DEFAULT_NAV,
      sections: DEFAULT_SECTIONS,
      doctors: [] as Doctor[],
      treatments: [] as Treatment[],
      testimonials: [] as Testimonial[],
      gallery: [] as GalleryItem[],
      news: [] as NewsArticle[],
      whatsapp: DEFAULT_WHATSAPP,
    };
  }

  try {
    const [
      settingsRes,
      navRes,
      sectionsRes,
      doctorsRes,
      treatmentsRes,
      testimonialsRes,
      galleryRes,
      newsRes,
      whatsappRes,
    ] = await Promise.all([
      supabase.from("website_settings").select("*").limit(1).maybeSingle(),
      supabase
        .from("navigation_items")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("homepage_sections")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("doctors")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("treatments")
        .select("*")
        .eq("is_active", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("testimonials")
        .select("*")
        .eq("is_visible", true)
        .order("is_featured", { ascending: false })
        .order("display_order", { ascending: true }),
      supabase
        .from("gallery_items")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true }),
      supabase
        .from("news_articles")
        .select("*")
        .eq("is_published", true)
        .order("is_featured", { ascending: false })
        .order("display_order", { ascending: true }),
      supabase.from("whatsapp_settings").select("*").limit(1).maybeSingle(),
    ]);

    return {
      settings: (settingsRes.data as WebsiteSettings | null) || DEFAULT_SETTINGS,
      navigation:
        navRes.data && navRes.data.length > 0
          ? (navRes.data as NavigationItem[])
          : DEFAULT_NAV,
      sections:
        sectionsRes.data && sectionsRes.data.length > 0
          ? (sectionsRes.data as HomepageSection[])
          : DEFAULT_SECTIONS,
      doctors: (doctorsRes.data as Doctor[] | null) || [],
      treatments: (treatmentsRes.data as Treatment[] | null) || [],
      testimonials: (testimonialsRes.data as Testimonial[] | null) || [],
      gallery: (galleryRes.data as GalleryItem[] | null) || [],
      news: (newsRes.data as NewsArticle[] | null) || [],
      whatsapp: (whatsappRes.data as WhatsAppSettings | null) || DEFAULT_WHATSAPP,
    };
  } catch {
    return {
      settings: DEFAULT_SETTINGS,
      navigation: DEFAULT_NAV,
      sections: DEFAULT_SECTIONS,
      doctors: [] as Doctor[],
      treatments: [] as Treatment[],
      testimonials: [] as Testimonial[],
      gallery: [] as GalleryItem[],
      news: [] as NewsArticle[],
      whatsapp: DEFAULT_WHATSAPP,
    };
  }
}

export const getPublicSiteData = cache(fetchPublicSiteDataCached);
