import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { requireAdminUser } from "@/lib/supabase/server";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type {
  Appointment,
  Doctor,
  GalleryItem,
  HomepageSection,
  NavigationItem,
  NewsArticle,
  Testimonial,
  Treatment,
  WebsiteSettings,
  WhatsAppSettings,
  WhatsAppTemplate,
} from "@/types/database";

async function DashboardLoader() {
  await connection();
  const auth = await requireAdminUser();
  if (!auth) {
    redirect("/admin/login");
  }

  const { supabase, admin } = auth;

  const [
    appointmentsRes,
    doctorsRes,
    treatmentsRes,
    sectionsRes,
    galleryRes,
    newsRes,
    testimonialsRes,
    whatsappRes,
    templatesRes,
    settingsRes,
    navRes,
  ] = await Promise.all([
    supabase.from("appointments").select("*").order("created_at", { ascending: false }),
    supabase.from("doctors").select("*").order("display_order", { ascending: true }),
    supabase.from("treatments").select("*").order("display_order", { ascending: true }),
    supabase.from("homepage_sections").select("*").order("display_order", { ascending: true }),
    supabase.from("gallery_items").select("*").order("display_order", { ascending: true }),
    supabase.from("news_articles").select("*").order("display_order", { ascending: true }),
    supabase.from("testimonials").select("*").order("display_order", { ascending: true }),
    supabase.from("whatsapp_settings").select("*").limit(1).maybeSingle(),
    supabase.from("whatsapp_templates").select("*").order("created_at", { ascending: false }),
    supabase.from("website_settings").select("*").limit(1).maybeSingle(),
    supabase.from("navigation_items").select("*").order("display_order", { ascending: true }),
  ]);

  return (
    <AdminDashboardClient
      adminName={admin.full_name}
      initialAppointments={(appointmentsRes.data as Appointment[]) || []}
      initialDoctors={(doctorsRes.data as Doctor[]) || []}
      initialTreatments={(treatmentsRes.data as Treatment[]) || []}
      initialSections={(sectionsRes.data as HomepageSection[]) || []}
      initialGallery={(galleryRes.data as GalleryItem[]) || []}
      initialNews={(newsRes.data as NewsArticle[]) || []}
      initialTestimonials={(testimonialsRes.data as Testimonial[]) || []}
      initialWhatsapp={(whatsappRes.data as WhatsAppSettings | null) || null}
      initialTemplates={(templatesRes.data as WhatsAppTemplate[]) || []}
      initialSettings={(settingsRes.data as WebsiteSettings | null) || null}
      initialNavigation={(navRes.data as NavigationItem[]) || []}
    />
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F5F6F7] text-sm text-[#5C6570]">
          Loading clinic admin dashboard...
        </div>
      }
    >
      <DashboardLoader />
    </Suspense>
  );
}
