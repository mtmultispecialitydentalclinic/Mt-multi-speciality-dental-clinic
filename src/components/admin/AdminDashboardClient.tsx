"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Calendar,
  CalendarCheck,
  ChevronDown,
  Edit3,
  ExternalLink,
  Eye,
  Globe,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  MessageCircle,
  MessageSquareQuote,
  Newspaper,
  Plus,
  Save,
  Stethoscope,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { CloudinaryUploadField } from "@/components/admin/CloudinaryUploadField";
import { CustomDatePicker } from "@/components/ui/CustomDatePicker";
import { buildWhatsAppClickToChatUrl, renderWhatsAppTemplate } from "@/lib/whatsapp";
import type {
  Appointment,
  AppointmentStatus,
  BackgroundStyle,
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

type TabId =
  | "dashboard"
  | "appointments"
  | "doctors"
  | "treatments"
  | "homepage"
  | "gallery"
  | "news"
  | "testimonials"
  | "whatsapp"
  | "settings";

interface Props {
  adminName: string;
  initialAppointments: Appointment[];
  initialDoctors: Doctor[];
  initialTreatments: Treatment[];
  initialSections: HomepageSection[];
  initialGallery: GalleryItem[];
  initialNews: NewsArticle[];
  initialTestimonials: Testimonial[];
  initialWhatsapp: WhatsAppSettings | null;
  initialTemplates: WhatsAppTemplate[];
  initialSettings: WebsiteSettings | null;
  initialNavigation: NavigationItem[];
}

const NAV_TABS: Array<{ id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "appointments", label: "Appointments", icon: CalendarCheck },
  { id: "doctors", label: "Doctors", icon: Users },
  { id: "treatments", label: "Services", icon: Stethoscope },
  { id: "homepage", label: "Homepage Sections", icon: LayoutTemplate },
  { id: "gallery", label: "Case Studies", icon: ImageIcon },
  { id: "news", label: "News", icon: Newspaper },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "settings", label: "Website Settings", icon: Globe },
];

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminDashboardClient({
  adminName,
  initialAppointments,
  initialDoctors,
  initialTreatments,
  initialSections,
  initialGallery,
  initialNews,
  initialTestimonials,
  initialWhatsapp,
  initialTemplates,
  initialSettings,
  initialNavigation,
}: Props) {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [appointments, setAppointments] = useState(initialAppointments);
  const [doctors, setDoctors] = useState(initialDoctors);
  const [treatments, setTreatments] = useState(initialTreatments);
  const [sections, setSections] = useState(initialSections);
  const [gallery, setGallery] = useState(initialGallery);
  const [news, setNews] = useState(initialNews);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [whatsapp, setWhatsapp] = useState<WhatsAppSettings>(
    initialWhatsapp || {
      id: "",
      whatsapp_number: "",
      is_enabled: true,
      cta_label: "Book via WhatsApp",
      default_appointment_message:
        "Hello {{clinic_name}}, I would like to book an appointment.\n\nName: {{patient_name}}\nPhone: {{patient_phone}}\nTreatment: {{treatment_name}}\nDoctor: {{doctor_name}}\nDate: {{appointment_date}}\nTime: {{appointment_time}}",
      confirmation_message:
        "Hello {{patient_name}}, your appointment at {{clinic_name}} with {{doctor_name}} for {{treatment_name}} on {{appointment_date}} at {{appointment_time}} is confirmed.",
      cloud_api_enabled: false,
      default_template_name: null,
    }
  );
  const [templates, setTemplates] = useState(initialTemplates);
  const [settings, setSettings] = useState<WebsiteSettings>(
    initialSettings || {
      id: "",
      clinic_name: "MT Multi Speciality Dental Clinic",
      tagline: "Precision Multi-Speciality Dental Care",
      logo_url: "/images/mt-logo.png",
      logo_public_id: null,
      favicon_url: null,
      favicon_public_id: null,
      primary_phone: "",
      whatsapp_number: "",
      email: "",
      address: "",
      google_maps_url: "",
      opening_hours: "",
      social_links: {},
      seo_title: "MT Multi Speciality Dental Clinic",
      seo_description: "",
      footer_description: "",
      copyright_text: "© MT Multi Speciality Dental Clinic. All rights reserved.",
    }
  );
  const [navigation, setNavigation] = useState(initialNavigation);

  // Filters for Appointments
  const [apptStatusFilter, setApptStatusFilter] = useState<string>("all");
  const [apptDoctorFilter, setApptDoctorFilter] = useState<string>("all");
  const [apptDateFilter, setApptDateFilter] = useState<string>("");
  const [viewingAppointment, setViewingAppointment] = useState<Appointment | null>(null);

  // Editing modals/forms
  const [editingDoctor, setEditingDoctor] = useState<Partial<Doctor> | null>(null);
  const [editingTreatment, setEditingTreatment] = useState<Partial<Treatment> | null>(null);
  const [editingSection, setEditingSection] = useState<HomepageSection | null>(null);
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryItem> | null>(null);
  const [editingNews, setEditingNews] = useState<Partial<NewsArticle> | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [newTemplate, setNewTemplate] = useState({ name: "", body_preview: "", category: "UTILITY" });
  const [deleteConfirm, setDeleteConfirm] = useState<{
    title: string;
    message: string;
    onConfirm: () => Promise<void>;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  function notify(text: string, type: "ok" | "err" = "ok") {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
    if (type === "ok") {
      fetch("/api/revalidate", { method: "POST" }).catch(() => {});
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  // Stats
  const stats = {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "pending").length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    completed: appointments.filter((a) => a.status === "completed").length,
    doctors: doctors.length,
    treatments: treatments.length,
  };

  const filteredAppointments = appointments.filter((a) => {
    if (apptStatusFilter !== "all" && a.status !== apptStatusFilter) return false;
    if (apptDoctorFilter !== "all" && a.doctor_id !== apptDoctorFilter) return false;
    if (apptDateFilter && a.preferred_date !== apptDateFilter) return false;
    return true;
  });

  // --- Appointment Actions ---
  async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
    const { error } = await supabase.from("appointments").update({ status }).eq("id", id);
    if (error) return notify(error.message, "err");
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    notify("Appointment status updated");
  }

  function deleteAppointment(id: string) {
    setDeleteConfirm({
      title: "Delete Appointment",
      message: "Are you sure you want to delete this appointment? This action cannot be undone.",
      onConfirm: async () => {
        const { error } = await supabase.from("appointments").delete().eq("id", id);
        if (error) return notify(error.message, "err");
        setAppointments((prev) => prev.filter((a) => a.id !== id));
        notify("Appointment deleted");
      },
    });
  }

  // --- Doctor CRUD ---
  async function saveDoctor(e: React.FormEvent) {
    e.preventDefault();
    if (!editingDoctor?.name || !editingDoctor?.qualification || !editingDoctor?.specialization) {
      return notify("Name, qualification, and specialization are required", "err");
    }
    const wantsHome = Boolean(editingDoctor.show_on_home);
    if (wantsHome) {
      const otherHomeCount = doctors.filter(
        (d) => d.id !== editingDoctor.id && d.show_on_home === true
      ).length;
      if (otherHomeCount >= 3) {
        return notify(
          "Maximum 3 doctors can be shown on the homepage. Untick another doctor first.",
          "err"
        );
      }
    }
    const payload = {
      name: editingDoctor.name,
      slug: editingDoctor.slug || slugify(editingDoctor.name),
      qualification: editingDoctor.qualification,
      specialization: editingDoctor.specialization,
      bio: editingDoctor.bio || null,
      experience_years: Number(editingDoctor.experience_years || 0),
      education: editingDoctor.education || null,
      expertise: editingDoctor.expertise || null,
      service_ids: editingDoctor.service_ids || [],
      linkedin_url: editingDoctor.linkedin_url || null,
      image_url: editingDoctor.image_url || null,
      image_public_id: editingDoctor.image_public_id || null,
      available_days: editingDoctor.available_days || null,
      available_hours: editingDoctor.available_hours || null,
      whatsapp_enabled: editingDoctor.whatsapp_enabled ?? true,
      show_on_home: wantsHome,
      display_order: Number(editingDoctor.display_order || doctors.length + 1),
      is_active: editingDoctor.is_active ?? true,
    };

    if (editingDoctor.id) {
      const { data, error } = await supabase
        .from("doctors")
        .update(payload)
        .eq("id", editingDoctor.id)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setDoctors((prev) => prev.map((d) => (d.id === editingDoctor.id ? (data as Doctor) : d)));
    } else {
      const { data, error } = await supabase.from("doctors").insert(payload).select().single();
      if (error) return notify(error.message, "err");
      setDoctors((prev) => [...prev, data as Doctor]);
    }
    setEditingDoctor(null);
    notify("Doctor saved successfully");
  }

  function deleteDoctor(doc: Doctor) {
    setDeleteConfirm({
      title: `Delete ${doc.name}?`,
      message: "This will permanently remove the doctor profile and photo from your clinic.",
      onConfirm: async () => {
        if (doc.image_public_id) {
          await fetch("/api/cloudinary/delete", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ public_id: doc.image_public_id, resource_type: "image" }),
          }).catch(() => {});
        }
        const { error } = await supabase.from("doctors").delete().eq("id", doc.id);
        if (error) return notify(error.message, "err");
        setDoctors((prev) => prev.filter((d) => d.id !== doc.id));
        notify("Doctor removed");
      },
    });
  }

  // --- Treatment CRUD ---
  async function saveTreatment(e: React.FormEvent) {
    e.preventDefault();
    if (!editingTreatment?.name || !editingTreatment?.short_description) {
      return notify("Treatment name and short description are required", "err");
    }
    const payload = {
      name: editingTreatment.name,
      slug: editingTreatment.slug || slugify(editingTreatment.name),
      short_description: editingTreatment.short_description,
      detailed_description: editingTreatment.detailed_description || null,
      image_url: editingTreatment.image_url || null,
      image_public_id: editingTreatment.image_public_id || null,
      banner_image_url: editingTreatment.banner_image_url || null,
      banner_image_public_id: editingTreatment.banner_image_public_id || null,
      benefits: editingTreatment.benefits || [],
      ideal_candidate: editingTreatment.ideal_candidate || [],
      process_overview: editingTreatment.process_overview || [],
      pricing_info: editingTreatment.pricing_info || [],
      duration_text: editingTreatment.duration_text || null,
      price_range: editingTreatment.price_range || null,
      recovery_time: editingTreatment.recovery_time || null,
      insurance_info: editingTreatment.insurance_info || null,
      display_order: Number(editingTreatment.display_order || treatments.length + 1),
      is_active: editingTreatment.is_active ?? true,
    };

    if (editingTreatment.id) {
      const { data, error } = await supabase
        .from("treatments")
        .update(payload)
        .eq("id", editingTreatment.id)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setTreatments((prev) =>
        prev.map((t) => (t.id === editingTreatment.id ? (data as Treatment) : t))
      );
    } else {
      const { data, error } = await supabase.from("treatments").insert(payload).select().single();
      if (error) return notify(error.message, "err");
      setTreatments((prev) => [...prev, data as Treatment]);
    }
    setEditingTreatment(null);
    notify("Treatment saved successfully");
  }

  function deleteTreatment(t: Treatment) {
    setDeleteConfirm({
      title: `Delete ${t.name}?`,
      message: "This will permanently remove this service from the website and Admin.",
      onConfirm: async () => {
        if (t.image_public_id) {
          await fetch("/api/cloudinary/delete", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ public_id: t.image_public_id, resource_type: "image" }),
          }).catch(() => {});
        }
        const { error } = await supabase.from("treatments").delete().eq("id", t.id);
        if (error) return notify(error.message, "err");
        setTreatments((prev) => prev.filter((x) => x.id !== t.id));
        notify("Treatment deleted");
      },
    });
  }

  // --- Homepage Section Save ---
  async function saveSection(e: React.FormEvent) {
    e.preventDefault();
    if (!editingSection) return;
    const { data, error } = await supabase
      .from("homepage_sections")
      .update({
        eyebrow: editingSection.eyebrow,
        title: editingSection.title,
        highlighted_text: editingSection.highlighted_text,
        description: editingSection.description,
        image_url: editingSection.image_url,
        image_public_id: editingSection.image_public_id,
        secondary_image_url: editingSection.secondary_image_url,
        secondary_image_public_id: editingSection.secondary_image_public_id,
        cta_primary_label: editingSection.cta_primary_label,
        cta_primary_href: editingSection.cta_primary_href,
        cta_secondary_label: editingSection.cta_secondary_label,
        cta_secondary_href: editingSection.cta_secondary_href,
        trust_text: editingSection.trust_text,
        show_trust_indicator: editingSection.show_trust_indicator,
        show_primary_cta: editingSection.show_primary_cta,
        show_secondary_cta: editingSection.show_secondary_cta,
        background_style: editingSection.background_style,
        content_json: editingSection.content_json || {},
        display_order: Number(editingSection.display_order),
        is_visible: editingSection.is_visible,
      })
      .eq("id", editingSection.id)
      .select()
      .single();

    if (error) return notify(error.message, "err");
    setSections((prev) =>
      prev
        .map((s) => (s.id === editingSection.id ? (data as HomepageSection) : s))
        .sort((a, b) => a.display_order - b.display_order)
    );
    setEditingSection(null);
    notify("Homepage section updated");
  }

  // --- Gallery CRUD ---
  async function saveGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    if (!editingGallery?.title) return notify("Title is required", "err");
    const payload = {
      title: editingGallery.title,
      category: editingGallery.category || "Clinic",
      media_type: editingGallery.media_type || "image",
      media_url: editingGallery.media_url || null,
      media_public_id: editingGallery.media_public_id || null,
      before_image_url: editingGallery.before_image_url || null,
      before_image_public_id: editingGallery.before_image_public_id || null,
      after_image_url: editingGallery.after_image_url || null,
      after_image_public_id: editingGallery.after_image_public_id || null,
      description: editingGallery.description || null,
      display_order: Number(editingGallery.display_order || gallery.length + 1),
      is_visible: editingGallery.is_visible ?? true,
    };

    if (editingGallery.id) {
      const { data, error } = await supabase
        .from("gallery_items")
        .update(payload)
        .eq("id", editingGallery.id)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setGallery((prev) =>
        prev.map((g) => (g.id === editingGallery.id ? (data as GalleryItem) : g))
      );
    } else {
      const { data, error } = await supabase
        .from("gallery_items")
        .insert(payload)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setGallery((prev) => [...prev, data as GalleryItem]);
    }
    setEditingGallery(null);
    notify("Gallery item saved");
  }

  // --- News CRUD ---
  async function saveNewsArticle(e: React.FormEvent) {
    e.preventDefault();
    if (!editingNews?.title) return notify("Article title is required", "err");
    const payload = {
      title: editingNews.title,
      slug: editingNews.slug || slugify(editingNews.title),
      category: editingNews.category || "Dental Care",
      excerpt: editingNews.excerpt || null,
      content: editingNews.content || null,
      image_url: editingNews.image_url || null,
      image_public_id: editingNews.image_public_id || null,
      author_name: editingNews.author_name || null,
      read_time: editingNews.read_time || "5 min read",
      is_featured: editingNews.is_featured ?? false,
      display_order: Number(editingNews.display_order || news.length + 1),
      is_published: editingNews.is_published ?? true,
    };

    if (editingNews.id) {
      const { data, error } = await supabase
        .from("news_articles")
        .update(payload)
        .eq("id", editingNews.id)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setNews((prev) => prev.map((n) => (n.id === editingNews.id ? (data as NewsArticle) : n)));
    } else {
      const { data, error } = await supabase
        .from("news_articles")
        .insert(payload)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setNews((prev) => [...prev, data as NewsArticle]);
    }
    setEditingNews(null);
    notify("News article saved");
  }

  function deleteNewsArticle(article: NewsArticle) {
    setDeleteConfirm({
      title: `Delete "${article.title}"?`,
      message: "This will permanently remove this news article from your website.",
      onConfirm: async () => {
        if (article.image_public_id) {
          await fetch("/api/cloudinary/delete", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ public_id: article.image_public_id, resource_type: "image" }),
          }).catch(() => {});
        }
        const { error } = await supabase.from("news_articles").delete().eq("id", article.id);
        if (error) return notify(error.message, "err");
        setNews((prev) => prev.filter((n) => n.id !== article.id));
        notify("News article deleted");
      },
    });
  }

  function deleteGalleryItem(item: GalleryItem) {
    setDeleteConfirm({
      title: `Delete "${item.title}"?`,
      message: "This will permanently remove this media item and its stored images.",
      onConfirm: async () => {
        const ids = [
          { id: item.media_public_id, type: item.media_type === "video" ? "video" : "image" },
          { id: item.before_image_public_id, type: "image" },
          { id: item.after_image_public_id, type: "image" },
        ];
        for (const entry of ids) {
          if (entry.id) {
            await fetch("/api/cloudinary/delete", {
              method: "DELETE",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ public_id: entry.id, resource_type: entry.type }),
            }).catch(() => {});
          }
        }
        const { error } = await supabase.from("gallery_items").delete().eq("id", item.id);
        if (error) return notify(error.message, "err");
        setGallery((prev) => prev.filter((g) => g.id !== item.id));
        notify("Gallery item deleted");
      },
    });
  }

  // --- Testimonials CRUD ---
  async function saveTestimonial(e: React.FormEvent) {
    e.preventDefault();
    if (!editingTestimonial?.patient_name || !editingTestimonial?.review_content) {
      return notify("Patient name and review text are required", "err");
    }
    const payload = {
      patient_name: editingTestimonial.patient_name,
      patient_photo_url: editingTestimonial.is_featured
        ? editingTestimonial.patient_photo_url || null
        : null,
      patient_photo_public_id: editingTestimonial.is_featured
        ? editingTestimonial.patient_photo_public_id || null
        : null,
      review_content: editingTestimonial.review_content,
      rating: Number(editingTestimonial.rating || 5),
      treatment_name: editingTestimonial.treatment_name || null,
      is_featured: Boolean(editingTestimonial.is_featured),
      display_order: Number(editingTestimonial.display_order || testimonials.length + 1),
      is_visible: editingTestimonial.is_visible ?? true,
    };

    if (editingTestimonial.id) {
      const { data, error } = await supabase
        .from("testimonials")
        .update(payload)
        .eq("id", editingTestimonial.id)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      setTestimonials((prev) =>
        prev.map((t) => (t.id === editingTestimonial.id ? (data as Testimonial) : t))
      );
    } else {
      const { data, error } = await supabase.from("testimonials").insert(payload).select().single();
      if (error) return notify(error.message, "err");
      setTestimonials((prev) => [...prev, data as Testimonial]);
    }
    setEditingTestimonial(null);
    notify("Testimonial saved");
  }

  function deleteTestimonial(item: Testimonial) {
    setDeleteConfirm({
      title: "Delete Testimonial?",
      message: `Remove the patient review from ${item.patient_name}?`,
      onConfirm: async () => {
        const { error } = await supabase.from("testimonials").delete().eq("id", item.id);
        if (error) return notify(error.message, "err");
        setTestimonials((prev) => prev.filter((t) => t.id !== item.id));
        notify("Testimonial deleted");
      },
    });
  }

  // --- WhatsApp Settings Save ---
  async function saveWhatsappSettings(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      whatsapp_number: whatsapp.whatsapp_number,
      is_enabled: whatsapp.is_enabled,
      cta_label: whatsapp.cta_label,
      default_appointment_message: whatsapp.default_appointment_message,
      confirmation_message: whatsapp.confirmation_message,
      cloud_api_enabled: whatsapp.cloud_api_enabled,
      default_template_name: whatsapp.default_template_name,
    };

    if (whatsapp.id) {
      const { error } = await supabase.from("whatsapp_settings").update(payload).eq("id", whatsapp.id);
      if (error) return notify(error.message, "err");
    } else {
      const { data, error } = await supabase
        .from("whatsapp_settings")
        .insert(payload)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      if (data) setWhatsapp(data as WhatsAppSettings);
    }
    notify("WhatsApp settings saved");
  }

  async function addWhatsappTemplate(e: React.FormEvent) {
    e.preventDefault();
    if (!newTemplate.name || !newTemplate.body_preview) return;
    const { data, error } = await supabase
      .from("whatsapp_templates")
      .insert({
        name: newTemplate.name,
        category: newTemplate.category,
        body_preview: newTemplate.body_preview,
        meta_status: "APPROVED",
      })
      .select()
      .single();
    if (error) return notify(error.message, "err");
    setTemplates((prev) => [data as WhatsAppTemplate, ...prev]);
    setNewTemplate({ name: "", body_preview: "", category: "UTILITY" });
    notify("Template added");
  }

  // --- Website Settings Save ---
  async function saveWebsiteSettings(e: React.FormEvent) {
    e.preventDefault();
    const payload = {
      clinic_name: settings.clinic_name,
      tagline: settings.tagline,
      logo_url: settings.logo_url,
      logo_public_id: settings.logo_public_id,
      primary_phone: settings.primary_phone,
      whatsapp_number: settings.whatsapp_number,
      email: settings.email,
      address: settings.address,
      google_maps_url: settings.google_maps_url,
      google_maps_embed_url: settings.google_maps_embed_url || null,
      opening_hours: settings.opening_hours,
      social_links: settings.social_links || {},
      seo_title: settings.seo_title,
      seo_description: settings.seo_description,
      footer_description: settings.footer_description,
      copyright_text: settings.copyright_text,
    };

    if (settings.id) {
      const { error } = await supabase.from("website_settings").update(payload).eq("id", settings.id);
      if (error) return notify(error.message, "err");
    } else {
      const { data, error } = await supabase
        .from("website_settings")
        .insert(payload)
        .select()
        .single();
      if (error) return notify(error.message, "err");
      if (data) setSettings(data as WebsiteSettings);
    }

    if (whatsapp.id) {
      await supabase
        .from("whatsapp_settings")
        .update({ whatsapp_number: settings.whatsapp_number })
        .eq("id", whatsapp.id);
    }

    for (const nav of navigation) {
      await supabase
        .from("navigation_items")
        .update({ label: nav.label, is_visible: nav.is_visible, display_order: nav.display_order })
        .eq("id", nav.id);
    }

    notify("Website settings & navigation saved");
  }

  return (
    <div className="min-h-screen bg-[#F5F6F7] flex">
      {/* Prominent Save / Action Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed top-5 right-5 z-50 flex items-center gap-2.5 px-5 py-3.5 rounded-full shadow-2xl text-sm font-semibold transition-all ${
            toast.type === "ok"
              ? "bg-[#181C12] text-white border-2 border-[#C7EF54]"
              : "bg-red-600 text-white border-2 border-red-400"
          }`}
        >
          <span
            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
              toast.type === "ok" ? "bg-[#C7EF54]" : "bg-white"
            }`}
          />
          <span>{toast.text}</span>
        </div>
      )}

      {/* Fixed Sticky Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#1F2428] text-white flex flex-col justify-between transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:translate-x-0 shrink-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="h-20 px-5 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <img
                src={settings.logo_url || "/images/mt-logo.png"}
                alt="Logo"
                className="w-10 h-10 p-1 rounded-xl object-contain bg-[#0e3e0e] border border-[#d1d5db]"
              />
              <div>
                <p className="font-bold text-sm leading-tight">MT Dental Admin</p>
                <p className="text-[11px] text-[#A8E62D]">{adminName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/70"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#A8E62D] text-[#14171A] font-semibold"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Live Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/15 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#E5E8EC] px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#F5F6F7]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-[#1F2428]">
              {NAV_TABS.find((t) => t.id === activeTab)?.label}
            </h1>
          </div>
          <span className="text-xs text-[#5C6570] hidden sm:inline">
            {settings.clinic_name}
          </span>
        </header>

        <main className="p-4 sm:p-6 lg:px-8 w-full space-y-6">
          {/* 1. DASHBOARD OVERVIEW */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: "Total Appointments", value: stats.total },
                  { label: "Pending Requests", value: stats.pending },
                  { label: "Confirmed", value: stats.confirmed },
                  { label: "Completed", value: stats.completed },
                  { label: "Total Doctors", value: stats.doctors },
                  { label: "Total Treatments", value: stats.treatments },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-5"
                  >
                    <p className="text-xs font-semibold text-[#5C6570]">{card.label}</p>
                    <p className="text-3xl font-extrabold text-[#1F2428] mt-1">{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-base">Recent Appointments</h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("appointments")}
                    className="text-xs font-semibold text-[#5A8F00] hover:underline"
                  >
                    View all →
                  </button>
                </div>
                {appointments.length === 0 ? (
                  <p className="text-sm text-[#5C6570]">No appointments submitted yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="text-xs text-[#5C6570] border-b border-[#E5E8EC]">
                        <tr>
                          <th className="py-2 pr-4">Patient</th>
                          <th className="py-2 pr-4">Treatment</th>
                          <th className="py-2 pr-4">Doctor</th>
                          <th className="py-2 pr-4">Date & Time</th>
                          <th className="py-2">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E8EC]">
                        {appointments.slice(0, 6).map((a) => (
                          <tr key={a.id}>
                            <td className="py-3 pr-4 font-semibold">{a.patient_name}</td>
                            <td className="py-3 pr-4 text-[#5C6570]">
                              {a.treatment_name_snapshot || "Consultation"}
                            </td>
                            <td className="py-3 pr-4 text-[#5C6570]">
                              {a.doctor_name_snapshot || "Any"}
                            </td>
                            <td className="py-3 pr-4 text-[#5C6570]">
                              {a.preferred_date} · {a.preferred_time}
                            </td>
                            <td className="py-3">
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold capitalize bg-[#F3FCE3] text-[#5A8F00]">
                                {a.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. APPOINTMENTS */}
          {activeTab === "appointments" && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-white border border-[#E5E8EC] p-4 flex flex-wrap gap-3 items-center">
                <div className="relative">
                  <select
                    value={apptStatusFilter}
                    onChange={(e) => setApptStatusFilter(e.target.value)}
                    className="appearance-none pl-3.5 pr-9 py-2 rounded-xl border border-[#E5E8EC] text-sm bg-[#F5F6F7]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#5C6570] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>

                <div className="relative">
                  <select
                    value={apptDoctorFilter}
                    onChange={(e) => setApptDoctorFilter(e.target.value)}
                    className="appearance-none pl-3.5 pr-9 py-2 rounded-xl border border-[#E5E8EC] text-sm bg-[#F5F6F7]"
                  >
                    <option value="all">All Doctors</option>
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#5C6570] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                </div>

                <CustomDatePicker
                  value={apptDateFilter}
                  onChange={setApptDateFilter}
                  placeholder="DD/MM/YYYY or pick date"
                  className="sm:w-56"
                  inputClassName="w-full pl-3.5 pr-10 py-2 rounded-xl border border-[#E5E8EC] text-sm bg-[#F5F6F7] focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
                />
                {apptDateFilter && (
                  <button
                    type="button"
                    onClick={() => setApptDateFilter("")}
                    className="text-xs font-semibold text-[#29B6D8]"
                  >
                    Clear date
                  </button>
                )}
              </div>

              <div className="rounded-2xl bg-white border border-[#E5E8EC] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#F5F6F7] text-xs text-[#5C6570] border-b border-[#E5E8EC]">
                      <tr>
                        <th className="px-4 py-3">Patient</th>
                        <th className="px-3 py-3">Phone</th>
                        <th className="px-3 py-3">Treatment / Doctor</th>
                        <th className="px-3 py-3">Preferred Slot</th>
                        <th className="px-3 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E8EC]">
                      {filteredAppointments.map((a) => {
                        const confirmMsg = renderWhatsAppTemplate(
                          whatsapp.confirmation_message,
                          {
                            patient_name: a.patient_name,
                            patient_phone: a.patient_phone,
                            doctor_name: a.doctor_name_snapshot || "our specialist",
                            treatment_name: a.treatment_name_snapshot || "Dental Consultation",
                            appointment_date: a.preferred_date,
                            appointment_time: a.preferred_time,
                            clinic_name: settings.clinic_name,
                          }
                        );
                        const waPatientUrl = buildWhatsAppClickToChatUrl(
                          a.patient_phone,
                          confirmMsg
                        );
                        const bookedTimeLabel = a.created_at
                          ? new Date(a.created_at).toLocaleString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : null;

                        return (
                          <tr key={a.id} className="align-middle">
                            <td className="px-4 py-3 max-w-[240px]">
                              <p className="font-semibold text-[#181C12] truncate">
                                {a.patient_name}
                              </p>
                              {a.message && (
                                <p className="text-xs text-[#5C6570] truncate">
                                  {a.message}
                                </p>
                              )}
                            </td>
                            <td className="px-3 py-3 whitespace-nowrap text-[#181C12]">
                              {a.patient_phone}
                            </td>
                            <td className="px-3 py-3 min-w-[220px]">
                              <p className="font-medium text-[#181C12] leading-snug">
                                {a.treatment_name_snapshot || "—"}
                              </p>
                              <p className="text-xs text-[#5C6570] mt-0.5">
                                {a.doctor_name_snapshot || "Any Doctor"}
                              </p>
                            </td>
                            <td className="px-3 py-3 whitespace-nowrap">
                              <p className="font-medium text-[#181C12]">
                                {a.preferred_date} · {a.preferred_time}
                              </p>
                              {bookedTimeLabel && (
                                <p className="text-[11px] text-[#5C6570]">
                                  Booked: {bookedTimeLabel}
                                </p>
                              )}
                            </td>
                            <td className="px-3 py-3">
                              <div className="relative inline-block">
                                <select
                                  value={a.status}
                                  onChange={(e) =>
                                    updateAppointmentStatus(
                                      a.id,
                                      e.target.value as AppointmentStatus
                                    )
                                  }
                                  className="appearance-none pl-3 pr-8 py-1.5 rounded-xl border border-[#E5E8EC] text-xs font-semibold bg-[#F5F6F7]"
                                >
                                  <option value="pending">Pending</option>
                                  <option value="confirmed">Confirmed</option>
                                  <option value="completed">Completed</option>
                                  <option value="cancelled">Cancelled</option>
                                </select>
                                <ChevronDown className="w-3.5 h-3.5 text-[#5C6570] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setViewingAppointment(a)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F5F6F7] hover:bg-[#C7EF54] text-[#181C12] text-xs font-semibold transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>View</span>
                                </button>
                                {waPatientUrl && (
                                  <a
                                    href={waPatientUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title="Message on WhatsApp"
                                    className="inline-flex items-center justify-center p-1.5 rounded-xl bg-[#F3FCE3] text-[#5A8F00] hover:bg-[#C7EF54] hover:text-[#181C12] transition-colors"
                                  >
                                    <MessageCircle className="w-4 h-4" />
                                  </a>
                                )}
                                <button
                                  type="button"
                                  onClick={() => deleteAppointment(a.id)}
                                  title="Delete appointment"
                                  className="inline-flex items-center justify-center p-1.5 rounded-xl text-red-600 hover:bg-red-50 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filteredAppointments.length === 0 && (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-[#5C6570]">
                            No appointments match your filter.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. DOCTORS */}
          {activeTab === "doctors" && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingDoctor({
                      name: "",
                      qualification: "",
                      specialization: "",
                      experience_years: 0,
                      whatsapp_enabled: true,
                      is_active: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Doctor
                </button>
              </div>

              {editingDoctor && (
                <form
                  onSubmit={saveDoctor}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
                >
                  <h3 className="font-bold text-base">
                    {editingDoctor.id ? "Edit Doctor" : "New Doctor"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Doctor Name (e.g. Dr. A. Sharma)"
                      value={editingDoctor.name || ""}
                      onChange={(e) => setEditingDoctor({ ...editingDoctor, name: e.target.value })}
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      required
                      placeholder="Qualification (e.g. MDS Prosthodontics)"
                      value={editingDoctor.qualification || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, qualification: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      required
                      placeholder="Specialization (e.g. Implantologist)"
                      value={editingDoctor.specialization || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, specialization: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      type="number"
                      placeholder="Years of Experience"
                      value={editingDoctor.experience_years ?? 0}
                      onChange={(e) =>
                        setEditingDoctor({
                          ...editingDoctor,
                          experience_years: Number(e.target.value),
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Available Days (e.g. Mon – Sat)"
                      value={editingDoctor.available_days || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, available_days: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Available Hours (e.g. 10:00 AM – 7:00 PM)"
                      value={editingDoctor.available_hours || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, available_hours: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Education (e.g. DMD, Columbia University)"
                      value={editingDoctor.education || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, education: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="LinkedIn URL (optional)"
                      value={editingDoctor.linkedin_url || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, linkedin_url: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Expertise (e.g. Guided implant surgery, immediate-load protocols)"
                      value={editingDoctor.expertise || ""}
                      onChange={(e) =>
                        setEditingDoctor({ ...editingDoctor, expertise: e.target.value })
                      }
                      className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Simple doctor description / background..."
                    value={editingDoctor.bio || ""}
                    onChange={(e) => setEditingDoctor({ ...editingDoctor, bio: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />

                  {/* Offered Services Dropdown Selector */}
                  <div className="rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#5C6670]">
                        Offered Services (select from existing treatments)
                      </span>
                      <select
                        value=""
                        onChange={(e) => {
                          const id = e.target.value;
                          if (!id) return;
                          const current = editingDoctor.service_ids || [];
                          if (!current.includes(id)) {
                            setEditingDoctor({
                              ...editingDoctor,
                              service_ids: [...current, id],
                            });
                          }
                        }}
                        className="px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                      >
                        <option value="">+ Add a service...</option>
                        {treatments
                          .filter((t) => !(editingDoctor.service_ids || []).includes(t.id))
                          .map((t) => (
                            <option key={t.id} value={t.id}>
                              {t.name}
                            </option>
                          ))}
                      </select>
                    </div>
                    {(editingDoctor.service_ids || []).length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {(editingDoctor.service_ids || []).map((sid) => {
                          const tr = treatments.find((t) => t.id === sid);
                          if (!tr) return null;
                          return (
                            <span
                              key={sid}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-[#E5E8EC] text-xs font-semibold text-[#181C12]"
                            >
                              {tr.name}
                              <button
                                type="button"
                                onClick={() =>
                                  setEditingDoctor({
                                    ...editingDoctor,
                                    service_ids: (editingDoctor.service_ids || []).filter(
                                      (id) => id !== sid
                                    ),
                                  })
                                }
                                className="text-red-500 hover:text-red-700 font-bold"
                                aria-label={`Remove ${tr.name}`}
                              >
                                ×
                              </button>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <CloudinaryUploadField
                    label="Doctor Profile Photo"
                    folder="doctors"
                    value={editingDoctor.image_url}
                    publicId={editingDoctor.image_public_id}
                    onChange={(url, public_id) =>
                      setEditingDoctor({
                        ...editingDoctor,
                        image_url: url,
                        image_public_id: public_id,
                      })
                    }
                  />
                  <div className="flex items-center gap-6 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingDoctor.whatsapp_enabled ?? true}
                        onChange={(e) =>
                          setEditingDoctor({
                            ...editingDoctor,
                            whatsapp_enabled: e.target.checked,
                          })
                        }
                      />
                      Enable WhatsApp CTA
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingDoctor.show_on_home === true}
                        onChange={(e) => {
                          if (e.target.checked) {
                            const otherCount = doctors.filter(
                              (d) => d.id !== editingDoctor.id && d.show_on_home === true
                            ).length;
                            if (otherCount >= 3) {
                              notify(
                                "Maximum 3 doctors can be shown on the homepage. Untick another doctor first.",
                                "err"
                              );
                              return;
                            }
                          }
                          setEditingDoctor({ ...editingDoctor, show_on_home: e.target.checked });
                        }}
                      />
                      Show on Homepage (max 3)
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingDoctor.is_active ?? true}
                        onChange={(e) =>
                          setEditingDoctor({ ...editingDoctor, is_active: e.target.checked })
                        }
                      />
                      Active on Website
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#1F2428] text-white text-sm font-semibold"
                    >
                      Save Doctor
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingDoctor(null)}
                      className="px-5 py-2.5 rounded-full bg-[#F5F6F7] text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {doctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={doc.image_url || "/images/mt-logo.png"}
                        alt={doc.name}
                        className="w-16 h-16 rounded-2xl object-cover bg-[#F5F6F7]"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-sm">{doc.name}</p>
                          {doc.show_on_home !== false && (
                            <span className="px-2 py-0.5 rounded-full bg-[#C7EF54] text-[#181C12] text-[10px] font-bold">
                              Homepage
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5A8F00] font-semibold">
                          {doc.specialization}
                        </p>
                        <p className="text-xs text-[#5C6570]">{doc.qualification}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingDoctor(doc);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="p-2 rounded-xl bg-[#F5F6F7] hover:bg-[#A8E62D]"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDoctor(doc)}
                        className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. TREATMENTS */}
          {activeTab === "treatments" && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingTreatment({
                      name: "",
                      short_description: "",
                      detailed_description: "",
                      is_active: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Treatment
                </button>
              </div>

              {editingTreatment && (
                <form
                  onSubmit={saveTreatment}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 sm:p-8 space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-[#E5E8EC] pb-4">
                    <h3 className="font-bold text-lg">
                      {editingTreatment.id ? `Edit Service: ${editingTreatment.name}` : "New Service"}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingTreatment(null)}
                      className="text-xs font-semibold text-[#5C6570] hover:text-[#1F2428]"
                    >
                      Close
                    </button>
                  </div>

                  {/* Basic Info & Quick Metadata */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="space-y-1.5 text-xs font-semibold">
                      <span>Service Name *</span>
                      <input
                        required
                        placeholder="e.g. Dental Implants"
                        value={editingTreatment.name || ""}
                        onChange={(e) =>
                          setEditingTreatment({ ...editingTreatment, name: e.target.value })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold">
                      <span>Treatment Time</span>
                      <input
                        placeholder="e.g. 2–3 visits"
                        value={editingTreatment.duration_text || ""}
                        onChange={(e) =>
                          setEditingTreatment({
                            ...editingTreatment,
                            duration_text: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold">
                      <span>Price Range</span>
                      <input
                        placeholder="e.g. ₹25,000 – ₹45,000"
                        value={editingTreatment.price_range || ""}
                        onChange={(e) =>
                          setEditingTreatment({
                            ...editingTreatment,
                            price_range: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold">
                      <span>Recovery Time</span>
                      <input
                        placeholder="e.g. Approx. 1 week"
                        value={editingTreatment.recovery_time || ""}
                        onChange={(e) =>
                          setEditingTreatment({
                            ...editingTreatment,
                            recovery_time: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                      />
                    </label>
                    <label className="space-y-1.5 text-xs font-semibold sm:col-span-2">
                      <span>Insurance / Payment Info</span>
                      <input
                        placeholder="e.g. EMI & major plans accepted"
                        value={editingTreatment.insurance_info || ""}
                        onChange={(e) =>
                          setEditingTreatment({
                            ...editingTreatment,
                            insurance_info: e.target.value,
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-semibold">
                    <span>Short Description *</span>
                    <input
                      required
                      placeholder="1–2 line summary shown on cards"
                      value={editingTreatment.short_description || ""}
                      onChange={(e) =>
                        setEditingTreatment({
                          ...editingTreatment,
                          short_description: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs font-semibold">
                    <span>Detailed Overview</span>
                    <textarea
                      rows={3}
                      placeholder="Detailed explanation shown in the Benefits overview..."
                      value={editingTreatment.detailed_description || ""}
                      onChange={(e) =>
                        setEditingTreatment({
                          ...editingTreatment,
                          detailed_description: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <CloudinaryUploadField
                      label="Homepage Card Image"
                      folder="treatments/cards"
                      value={editingTreatment.image_url}
                      publicId={editingTreatment.image_public_id}
                      onChange={(url, public_id) =>
                        setEditingTreatment({
                          ...editingTreatment,
                          image_url: url,
                          image_public_id: public_id,
                        })
                      }
                    />
                    <CloudinaryUploadField
                      label="Services Page Big Banner Image (858 × 622 px landscape)"
                      folder="treatments/banners"
                      value={editingTreatment.banner_image_url}
                      publicId={editingTreatment.banner_image_public_id}
                      onChange={(url, public_id) =>
                        setEditingTreatment({
                          ...editingTreatment,
                          banner_image_url: url,
                          banner_image_public_id: public_id,
                        })
                      }
                    />
                  </div>

                  {/* 1. Key/Value Row Editor: Benefits */}
                  <div className="rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1F2428]">Benefits</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingTreatment({
                            ...editingTreatment,
                            benefits: [
                              ...(editingTreatment.benefits || []),
                              { title: "", description: "" },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C7EF54] text-[#181C12] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Benefit
                      </button>
                    </div>
                    <div className="space-y-3">
                      {(editingTreatment.benefits || []).map((b, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-white p-3.5 rounded-xl border border-[#E5E8EC]"
                        >
                          <input
                            placeholder="Benefit Title"
                            value={b.title}
                            onChange={(e) => {
                              const next = [...(editingTreatment.benefits || [])];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setEditingTreatment({ ...editingTreatment, benefits: next });
                            }}
                            className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs font-semibold"
                          />
                          <input
                            placeholder="Benefit Description"
                            value={b.description}
                            onChange={(e) => {
                              const next = [...(editingTreatment.benefits || [])];
                              next[idx] = { ...next[idx], description: e.target.value };
                              setEditingTreatment({ ...editingTreatment, benefits: next });
                            }}
                            className="sm:col-span-7 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = (editingTreatment.benefits || []).filter(
                                (_, i) => i !== idx
                              );
                              setEditingTreatment({ ...editingTreatment, benefits: next });
                            }}
                            className="sm:col-span-1 text-red-600 p-2 hover:bg-red-50 rounded-lg flex justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 2. Key/Value Row Editor: Ideal Candidate */}
                  <div className="rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1F2428]">Ideal Candidate</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingTreatment({
                            ...editingTreatment,
                            ideal_candidate: [...(editingTreatment.ideal_candidate || []), ""],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C7EF54] text-[#181C12] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Point
                      </button>
                    </div>
                    <div className="space-y-2.5">
                      {(editingTreatment.ideal_candidate || []).map((pt, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <input
                            placeholder="e.g. Adults with single or multiple missing teeth"
                            value={pt}
                            onChange={(e) => {
                              const next = [...(editingTreatment.ideal_candidate || [])];
                              next[idx] = e.target.value;
                              setEditingTreatment({ ...editingTreatment, ideal_candidate: next });
                            }}
                            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E5E8EC] bg-white text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = (editingTreatment.ideal_candidate || []).filter(
                                (_, i) => i !== idx
                              );
                              setEditingTreatment({ ...editingTreatment, ideal_candidate: next });
                            }}
                            className="text-red-600 p-2 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Key/Value Row Editor: Process Overview */}
                  <div className="rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1F2428]">Process Overview</span>
                      <button
                        type="button"
                        onClick={() => {
                          const cur = editingTreatment.process_overview || [];
                          setEditingTreatment({
                            ...editingTreatment,
                            process_overview: [
                              ...cur,
                              { step: `0${cur.length + 1}`, title: "", description: "" },
                            ],
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C7EF54] text-[#181C12] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Step
                      </button>
                    </div>
                    <div className="space-y-3">
                      {(editingTreatment.process_overview || []).map((st, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-white p-3.5 rounded-xl border border-[#E5E8EC]"
                        >
                          <input
                            placeholder="01"
                            value={st.step}
                            onChange={(e) => {
                              const next = [...(editingTreatment.process_overview || [])];
                              next[idx] = { ...next[idx], step: e.target.value };
                              setEditingTreatment({ ...editingTreatment, process_overview: next });
                            }}
                            className="sm:col-span-2 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs font-bold"
                          />
                          <input
                            placeholder="Step Title"
                            value={st.title}
                            onChange={(e) => {
                              const next = [...(editingTreatment.process_overview || [])];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setEditingTreatment({ ...editingTreatment, process_overview: next });
                            }}
                            className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs font-semibold"
                          />
                          <input
                            placeholder="Step Description"
                            value={st.description}
                            onChange={(e) => {
                              const next = [...(editingTreatment.process_overview || [])];
                              next[idx] = { ...next[idx], description: e.target.value };
                              setEditingTreatment({ ...editingTreatment, process_overview: next });
                            }}
                            className="sm:col-span-5 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = (editingTreatment.process_overview || []).filter(
                                (_, i) => i !== idx
                              );
                              setEditingTreatment({ ...editingTreatment, process_overview: next });
                            }}
                            className="sm:col-span-1 text-red-600 p-2 hover:bg-red-50 rounded-lg flex justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 4. Key/Value Row Editor: Pricing */}
                  <div className="rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1F2428]">Pricing Items</span>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingTreatment({
                            ...editingTreatment,
                            pricing_info: [
                              ...(editingTreatment.pricing_info || []),
                              { item: "", price: "", note: "" },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C7EF54] text-[#181C12] text-xs font-semibold"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Price Item
                      </button>
                    </div>
                    <div className="space-y-3">
                      {(editingTreatment.pricing_info || []).map((pr, idx) => (
                        <div
                          key={idx}
                          className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center bg-white p-3.5 rounded-xl border border-[#E5E8EC]"
                        >
                          <input
                            placeholder="Item Name (e.g. Zirconia Crown)"
                            value={pr.item}
                            onChange={(e) => {
                              const next = [...(editingTreatment.pricing_info || [])];
                              next[idx] = { ...next[idx], item: e.target.value };
                              setEditingTreatment({ ...editingTreatment, pricing_info: next });
                            }}
                            className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs font-semibold"
                          />
                          <input
                            placeholder="Price (e.g. ₹10,000)"
                            value={pr.price}
                            onChange={(e) => {
                              const next = [...(editingTreatment.pricing_info || [])];
                              next[idx] = { ...next[idx], price: e.target.value };
                              setEditingTreatment({ ...editingTreatment, pricing_info: next });
                            }}
                            className="sm:col-span-3 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs font-bold"
                          />
                          <input
                            placeholder="Note (optional)"
                            value={pr.note || ""}
                            onChange={(e) => {
                              const next = [...(editingTreatment.pricing_info || [])];
                              next[idx] = { ...next[idx], note: e.target.value };
                              setEditingTreatment({ ...editingTreatment, pricing_info: next });
                            }}
                            className="sm:col-span-4 px-3 py-2 rounded-lg border border-[#E5E8EC] text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = (editingTreatment.pricing_info || []).filter(
                                (_, i) => i !== idx
                              );
                              setEditingTreatment({ ...editingTreatment, pricing_info: next });
                            }}
                            className="sm:col-span-1 text-red-600 p-2 hover:bg-red-50 rounded-lg flex justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={editingTreatment.is_active ?? true}
                      onChange={(e) =>
                        setEditingTreatment({ ...editingTreatment, is_active: e.target.checked })
                      }
                    />
                    Active on Website
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#1F2428] text-white text-sm font-semibold"
                    >
                      Save Treatment
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingTreatment(null)}
                      className="px-5 py-2.5 rounded-full bg-[#F5F6F7] text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {treatments.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-5 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={t.image_url || "/images/mt-logo.png"}
                        alt={t.name}
                        className="w-16 h-16 rounded-2xl object-cover bg-[#F5F6F7]"
                      />
                      <div>
                        <p className="font-bold text-sm">{t.name}</p>
                        <p className="text-xs text-[#5C6570] line-clamp-2">
                          {t.short_description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTreatment(t);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="p-2 rounded-xl bg-[#F5F6F7] hover:bg-[#A8E62D]"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTreatment(t)}
                        className="p-2 rounded-xl text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. HOMEPAGE SECTIONS (HERO & SECTION MANAGER) */}
          {activeTab === "homepage" && (
            <div className="space-y-5">
              {editingSection && (
                <form
                  onSubmit={saveSection}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base">
                      Editing: {editingSection.section_label}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingSection(null)}
                      className="text-xs text-[#5C6570]"
                    >
                      Close
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      placeholder="Eyebrow / Badge"
                      value={editingSection.eyebrow || ""}
                      onChange={(e) =>
                        setEditingSection({ ...editingSection, eyebrow: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Main Heading"
                      value={editingSection.title || ""}
                      onChange={(e) =>
                        setEditingSection({ ...editingSection, title: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Highlighted Serif Text"
                      value={editingSection.highlighted_text || ""}
                      onChange={(e) =>
                        setEditingSection({
                          ...editingSection,
                          highlighted_text: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Trust Indicator Text (Hero)"
                      value={editingSection.trust_text || ""}
                      onChange={(e) =>
                        setEditingSection({ ...editingSection, trust_text: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Primary CTA Label"
                      value={editingSection.cta_primary_label || ""}
                      onChange={(e) =>
                        setEditingSection({
                          ...editingSection,
                          cta_primary_label: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Primary CTA Link"
                      value={editingSection.cta_primary_href || ""}
                      onChange={(e) =>
                        setEditingSection({
                          ...editingSection,
                          cta_primary_href: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Secondary CTA Label"
                      value={editingSection.cta_secondary_label || ""}
                      onChange={(e) =>
                        setEditingSection({
                          ...editingSection,
                          cta_secondary_label: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Secondary CTA Link"
                      value={editingSection.cta_secondary_href || ""}
                      onChange={(e) =>
                        setEditingSection({
                          ...editingSection,
                          cta_secondary_href: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Section Description"
                    value={editingSection.description || ""}
                    onChange={(e) =>
                      setEditingSection({ ...editingSection, description: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />

                  {editingSection.section_key === "intro" && (
                    <div className="space-y-3 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <span className="block text-xs font-bold text-[#1F2428]">
                        Clinic Statistics (20+ Years, 2221+ Patients, 6+ Specialists)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[0, 1, 2].map((idx) => {
                          const currentStats = Array.isArray(editingSection.content_json?.stats)
                            ? (editingSection.content_json.stats as Array<{
                                label: string;
                                value: string;
                                suffix?: string;
                              }>)
                            : [];
                          const stat = currentStats[idx] || { label: "", value: "", suffix: "+" };
                          const updateStat = (patch: Partial<{ label: string; value: string; suffix: string }>) => {
                            const next = [0, 1, 2].map((i) =>
                              i === idx
                                ? {
                                    label: currentStats[i]?.label || "",
                                    value: currentStats[i]?.value || "",
                                    suffix: currentStats[i]?.suffix || "+",
                                    ...patch,
                                  }
                                : currentStats[i] || { label: "", value: "", suffix: "+" }
                            );
                            setEditingSection({
                              ...editingSection,
                              content_json: { ...editingSection.content_json, stats: next },
                            });
                          };
                          return (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-white border border-[#E5E8EC] space-y-2"
                            >
                              <div className="flex gap-2">
                                <input
                                  placeholder="Number (e.g. 20)"
                                  value={stat.value || ""}
                                  onChange={(e) => updateStat({ value: e.target.value })}
                                  className="w-2/3 px-2.5 py-1.5 rounded-lg border border-[#E5E8EC] text-xs"
                                />
                                <input
                                  placeholder="+"
                                  value={stat.suffix || ""}
                                  onChange={(e) => updateStat({ suffix: e.target.value })}
                                  className="w-1/3 px-2.5 py-1.5 rounded-lg border border-[#E5E8EC] text-xs"
                                />
                              </div>
                              <input
                                placeholder="Label (e.g. Years of experience)"
                                value={stat.label || ""}
                                onChange={(e) => updateStat({ label: e.target.value })}
                                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5E8EC] text-xs"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {editingSection.section_key === "benefits" && (
                    <div className="space-y-3 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <span className="block text-xs font-bold text-[#1F2428]">
                        3 Value Cards (shown below Featured Review — edit the Featured Review in Testimonials)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[0, 1, 2].map((idx) => {
                          const currentFeats = Array.isArray(editingSection.content_json?.features)
                            ? (editingSection.content_json.features as Array<{
                                title: string;
                                description: string;
                              }>)
                            : [];
                          const feat = currentFeats[idx] || { title: "", description: "" };
                          const updateFeat = (patch: Partial<{ title: string; description: string }>) => {
                            const next = [0, 1, 2].map((i) =>
                              i === idx
                                ? {
                                    title: currentFeats[i]?.title || "",
                                    description: currentFeats[i]?.description || "",
                                    ...patch,
                                  }
                                : currentFeats[i] || { title: "", description: "" }
                            );
                            setEditingSection({
                              ...editingSection,
                              content_json: { ...editingSection.content_json, features: next },
                            });
                          };
                          return (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-white border border-[#E5E8EC] space-y-2"
                            >
                              <input
                                placeholder="Card Title"
                                value={feat.title || ""}
                                onChange={(e) => updateFeat({ title: e.target.value })}
                                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5E8EC] text-xs font-semibold"
                              />
                              <textarea
                                rows={2}
                                placeholder="Card Description"
                                value={feat.description || ""}
                                onChange={(e) => updateFeat({ description: e.target.value })}
                                className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5E8EC] text-xs"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {editingSection.section_key === "about_how_we_work" && (
                    <div className="space-y-4 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1F2428]">
                          How We Work — Steps (Accordion Items)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const current = Array.isArray(editingSection.content_json?.steps)
                              ? (editingSection.content_json.steps as Array<Record<string, unknown>>)
                              : [];
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                steps: [
                                  ...current,
                                  {
                                    step: `0${current.length + 1} - STEP TITLE`,
                                    title: "New Step",
                                    description: "",
                                    image_url: "",
                                    bullets: [],
                                  },
                                ],
                              },
                            });
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C7EF54] text-[#181C12] text-xs font-semibold"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Step
                        </button>
                      </div>

                      {(Array.isArray(editingSection.content_json?.steps)
                        ? (editingSection.content_json.steps as Array<{
                            step?: string;
                            title?: string;
                            description?: string;
                            image_url?: string | null;
                            image_public_id?: string | null;
                            bullets?: string[];
                          }>)
                        : []
                      ).map((st, idx, arr) => {
                        const updateStep = (patch: Record<string, unknown>) => {
                          const next = arr.map((item, i) =>
                            i === idx ? { ...item, ...patch } : item
                          );
                          setEditingSection({
                            ...editingSection,
                            content_json: { ...editingSection.content_json, steps: next },
                          });
                        };

                        return (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-white border border-[#E5E8EC] space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#4A5E00]">
                                Step #{idx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = arr.filter((_, i) => i !== idx);
                                  setEditingSection({
                                    ...editingSection,
                                    content_json: { ...editingSection.content_json, steps: next },
                                  });
                                }}
                                className="text-xs text-red-600 hover:underline"
                              >
                                Remove
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <input
                                placeholder="Step Label (e.g. 01 - GUARANTEED DIAGNOSTICS)"
                                value={st.step || ""}
                                onChange={(e) => updateStep({ step: e.target.value })}
                                className="px-3 py-2 rounded-xl border border-[#E5E8EC] text-xs"
                              />
                              <input
                                placeholder="Step Heading"
                                value={st.title || ""}
                                onChange={(e) => updateStep({ title: e.target.value })}
                                className="px-3 py-2 rounded-xl border border-[#E5E8EC] text-xs"
                              />
                            </div>

                            <textarea
                              rows={2}
                              placeholder="Step description..."
                              value={st.description || ""}
                              onChange={(e) => updateStep({ description: e.target.value })}
                              className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] text-xs"
                            />

                            <textarea
                              rows={2}
                              placeholder="Bullet points (one per line)"
                              value={(st.bullets || []).join("\n")}
                              onChange={(e) =>
                                updateStep({
                                  bullets: e.target.value
                                    .split("\n")
                                    .map((x) => x.trim())
                                    .filter(Boolean),
                                })
                              }
                              className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] text-xs"
                            />

                            <CloudinaryUploadField
                              label={`Step #${idx + 1} Image`}
                              folder="sections/how-we-work"
                              value={st.image_url}
                              publicId={st.image_public_id}
                              onChange={(url, public_id) =>
                                updateStep({ image_url: url, image_public_id: public_id })
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {editingSection.section_key === "intro" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <p className="sm:col-span-2 text-xs font-bold uppercase tracking-wider text-[#5C6570]">
                        First Visit / Consultation Card (Green Card)
                      </p>
                      <label className="text-xs font-semibold space-y-1">
                        <span>Badge Label</span>
                        <input
                          value={String(editingSection.content_json?.promo_badge || "First Visit")}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_badge: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1">
                        <span>Card Link</span>
                        <input
                          value={String(editingSection.content_json?.promo_href || "/book")}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_href: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1 sm:col-span-2">
                        <span>Card Heading</span>
                        <input
                          value={String(
                            editingSection.content_json?.promo_title ||
                              "Your first consultation is free of charge"
                          )}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_title: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1 sm:col-span-2">
                        <span>Card Description</span>
                        <textarea
                          rows={2}
                          value={String(
                            editingSection.content_json?.promo_description ||
                              "Book a consultation today. We'd love to give you a reason to smile more ;)"
                          )}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_description: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                    </div>
                  )}

                  {editingSection.section_key === "hero" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <label className="text-xs font-semibold space-y-1">
                        <span>Review Rating (e.g. 4.8)</span>
                        <input
                          value={String(editingSection.content_json?.review_rating || "4.8")}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                review_rating: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1">
                        <span>Review Count Label</span>
                        <input
                          value={String(
                            editingSection.content_json?.review_count || "168 Reviews on Google"
                          )}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                review_count: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold sm:col-span-2">
                        <input
                          type="checkbox"
                          checked={editingSection.content_json?.show_stars !== false}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                show_stars: e.target.checked,
                              },
                            })
                          }
                        />
                        Show 5-Star Rating in Review Badge
                      </label>
                      <label className="flex items-center gap-2 text-xs font-semibold sm:col-span-2">
                        <input
                          type="checkbox"
                          checked={editingSection.show_trust_indicator}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              show_trust_indicator: e.target.checked,
                            })
                          }
                        />
                        Show Review Badge on Hero
                      </label>
                    </div>
                  )}

                  {["hero", "intro", "cta", "dentists_hero", "book_hero"].includes(
                    editingSection.section_key
                  ) && (
                    <div className="space-y-4">
                      <CloudinaryUploadField
                        label={
                          editingSection.section_key === "hero"
                            ? "Desktop Hero Image (Recommended: 16:9 / 1800×900 landscape)"
                            : "Section Image"
                        }
                        folder={`sections/${editingSection.section_key}`}
                        value={editingSection.image_url}
                        publicId={editingSection.image_public_id}
                        onChange={(url, public_id) =>
                          setEditingSection({
                            ...editingSection,
                            image_url: url,
                            image_public_id: public_id,
                          })
                        }
                      />
                      {editingSection.section_key === "intro" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F5F6F7] border border-[#E5E8EC]">
                      <p className="sm:col-span-2 text-xs font-bold uppercase tracking-wider text-[#5C6570]">
                        First Visit / Consultation Card (Green Card)
                      </p>
                      <label className="text-xs font-semibold space-y-1">
                        <span>Badge Label</span>
                        <input
                          value={String(editingSection.content_json?.promo_badge || "First Visit")}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_badge: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1">
                        <span>Card Link</span>
                        <input
                          value={String(editingSection.content_json?.promo_href || "/book")}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_href: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1 sm:col-span-2">
                        <span>Card Heading</span>
                        <input
                          value={String(
                            editingSection.content_json?.promo_title ||
                              "Your first consultation is free of charge"
                          )}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_title: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                      <label className="text-xs font-semibold space-y-1 sm:col-span-2">
                        <span>Card Description</span>
                        <textarea
                          rows={2}
                          value={String(
                            editingSection.content_json?.promo_description ||
                              "Book a consultation today. We'd love to give you a reason to smile more ;)"
                          )}
                          onChange={(e) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                promo_description: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-[#E5E8EC] bg-white text-sm"
                        />
                      </label>
                    </div>
                  )}

                  {editingSection.section_key === "hero" && (
                        <CloudinaryUploadField
                          label="Mobile Hero Image (Recommended: 3:4 / 900×1200 portrait)"
                          folder="sections/hero-mobile"
                          value={String(editingSection.content_json?.mobile_image_url || "")}
                          publicId={String(
                            editingSection.content_json?.mobile_image_public_id || ""
                          )}
                          onChange={(url, public_id) =>
                            setEditingSection({
                              ...editingSection,
                              content_json: {
                                ...editingSection.content_json,
                                mobile_image_url: url,
                                mobile_image_public_id: public_id,
                              },
                            })
                          }
                        />
                      )}
                    </div>
                  )}

                  <div className="pt-1">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <input
                        type="checkbox"
                        checked={editingSection.is_visible}
                        onChange={(e) =>
                          setEditingSection({ ...editingSection, is_visible: e.target.checked })
                        }
                      />
                      Show Section on Homepage
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
                    >
                      <Save className="w-4 h-4" /> Save Section
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {sections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-5 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#F5F6F7]">
                          #{sec.display_order}
                        </span>
                        <p className="font-bold text-sm">{sec.section_label}</p>
                        {!sec.is_visible && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">
                            Hidden
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5C6570] mt-1">
                        {sec.title} {sec.highlighted_text}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSection(sec);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F2428] text-white text-xs font-semibold"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. CASE STUDIES (Max 3) */}
          {activeTab === "gallery" && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold text-[#5C6570]">
                  Case Studies: {gallery.length} / 3 (maximum 3 allowed)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (gallery.length >= 3) {
                      notify("Maximum 3 Case Studies allowed. Edit or delete an existing one.", "err");
                      return;
                    }
                    setEditingGallery({
                      title: "",
                      category: "Implants",
                      media_type: "before_after",
                      is_visible: true,
                    });
                  }}
                  disabled={gallery.length >= 3}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" /> Add Case Study
                </button>
              </div>

              {editingGallery && (
                <form
                  onSubmit={saveGalleryItem}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      required
                      placeholder="Title"
                      value={editingGallery.title || ""}
                      onChange={(e) =>
                        setEditingGallery({ ...editingGallery, title: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Category (e.g. Clinic, Implants)"
                      value={editingGallery.category || ""}
                      onChange={(e) =>
                        setEditingGallery({ ...editingGallery, category: e.target.value })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <select
                      value={editingGallery.media_type || "image"}
                      onChange={(e) =>
                        setEditingGallery({
                          ...editingGallery,
                          media_type: e.target.value as GalleryItem["media_type"],
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    >
                      <option value="image">Image</option>
                      <option value="video">Video</option>
                      <option value="before_after">Before & After Pair</option>
                    </select>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Description or patient quote (shown on Case Studies / News)"
                    value={editingGallery.description || ""}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, description: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />

                  {editingGallery.media_type === "before_after" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <CloudinaryUploadField
                        label="Before Image"
                        folder="gallery/before-after"
                        value={editingGallery.before_image_url}
                        publicId={editingGallery.before_image_public_id}
                        onChange={(url, public_id) =>
                          setEditingGallery({
                            ...editingGallery,
                            before_image_url: url,
                            before_image_public_id: public_id,
                          })
                        }
                      />
                      <CloudinaryUploadField
                        label="After Image"
                        folder="gallery/before-after"
                        value={editingGallery.after_image_url}
                        publicId={editingGallery.after_image_public_id}
                        onChange={(url, public_id) =>
                          setEditingGallery({
                            ...editingGallery,
                            after_image_url: url,
                            after_image_public_id: public_id,
                          })
                        }
                      />
                    </div>
                  ) : (
                    <CloudinaryUploadField
                      label={editingGallery.media_type === "video" ? "Video File" : "Gallery Image"}
                      folder="gallery"
                      accept={editingGallery.media_type === "video" ? "video/*" : "image/*"}
                      resourceType={editingGallery.media_type === "video" ? "video" : "image"}
                      value={editingGallery.media_url}
                      publicId={editingGallery.media_public_id}
                      onChange={(url, public_id) =>
                        setEditingGallery({
                          ...editingGallery,
                          media_url: url,
                          media_public_id: public_id,
                        })
                      }
                    />
                  )}

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#1F2428] text-white text-sm font-semibold"
                    >
                      Save Media
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingGallery(null)}
                      className="px-5 py-2.5 rounded-full bg-[#F5F6F7] text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#5A8F00]">
                        {item.category} · {item.media_type}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGallery(item);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="p-1.5 rounded-lg bg-[#F5F6F7] hover:bg-[#C7EF54]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteGalleryItem(item)}
                          className="text-red-600 p-1.5 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="font-bold text-sm">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. NEWS ARTICLES (Dental World News) */}
          {activeTab === "news" && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingNews({
                      title: "",
                      category: "Dental Implants",
                      excerpt: "",
                      content: "",
                      author_name: "",
                      read_time: "5 min read",
                      is_featured: false,
                      is_published: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#C7EF54] text-[#181C12] text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add News Article
                </button>
              </div>

              {editingNews && (
                <form
                  onSubmit={saveNewsArticle}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
                >
                  <h3 className="font-bold text-base">
                    {editingNews.id ? "Edit News Article" : "New News Article"}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      required
                      placeholder="Article Title *"
                      value={editingNews.title || ""}
                      onChange={(e) => setEditingNews({ ...editingNews, title: e.target.value })}
                      className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Category (e.g. Dental Implants, Oral Care)"
                      value={editingNews.category || ""}
                      onChange={(e) => setEditingNews({ ...editingNews, category: e.target.value })}
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Read Time (e.g. 5 min read)"
                      value={editingNews.read_time || ""}
                      onChange={(e) => setEditingNews({ ...editingNews, read_time: e.target.value })}
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Author Name (optional)"
                      value={editingNews.author_name || ""}
                      onChange={(e) =>
                        setEditingNews({ ...editingNews, author_name: e.target.value })
                      }
                      className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Short Excerpt (1–2 line summary shown on News cards)"
                    value={editingNews.excerpt || ""}
                    onChange={(e) => setEditingNews({ ...editingNews, excerpt: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />

                  <textarea
                    rows={6}
                    placeholder="Full Article Description / Content (use blank lines between paragraphs)"
                    value={editingNews.content || ""}
                    onChange={(e) => setEditingNews({ ...editingNews, content: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />

                  <CloudinaryUploadField
                    label="News Cover Image"
                    folder="news"
                    value={editingNews.image_url}
                    publicId={editingNews.image_public_id}
                    onChange={(url, public_id) =>
                      setEditingNews({
                        ...editingNews,
                        image_url: url,
                        image_public_id: public_id,
                      })
                    }
                  />

                  <div className="flex flex-wrap items-center gap-6 text-sm">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingNews.is_featured ?? false}
                        onChange={(e) =>
                          setEditingNews({ ...editingNews, is_featured: e.target.checked })
                        }
                      />
                      Featured (Monthly Highlight)
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingNews.is_published ?? true}
                        onChange={(e) =>
                          setEditingNews({ ...editingNews, is_published: e.target.checked })
                        }
                      />
                      Published on Website
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#1F2428] text-white text-sm font-semibold"
                    >
                      Save News
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingNews(null)}
                      className="px-5 py-2.5 rounded-full bg-[#F5F6F7] text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {news.map((article) => (
                  <div
                    key={article.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#5A8F00]">
                        {article.category}
                        {article.is_featured ? " · Highlight" : ""}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNews(article);
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="p-1.5 rounded-lg bg-[#F5F6F7] hover:bg-[#C7EF54]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteNewsArticle(article)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold text-sm line-clamp-2">{article.title}</p>
                    {article.image_url && (
                      <img
                        src={article.image_url}
                        alt={article.title}
                        className="w-full h-36 object-cover rounded-xl"
                      />
                    )}
                    {article.excerpt && (
                      <p className="text-xs text-[#52525b] line-clamp-2">{article.excerpt}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. TESTIMONIALS */}
          {activeTab === "testimonials" && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setEditingTestimonial({
                      patient_name: "",
                      review_content: "",
                      rating: 5,
                      is_visible: true,
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
                >
                  <Plus className="w-4 h-4" /> Add Testimonial
                </button>
              </div>

              {editingTestimonial && (
                <form
                  onSubmit={saveTestimonial}
                  className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      required
                      placeholder="Patient Name"
                      value={editingTestimonial.patient_name || ""}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          patient_name: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      placeholder="Treatment Name"
                      value={editingTestimonial.treatment_name || ""}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          treatment_name: e.target.value,
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                    <input
                      type="number"
                      min={1}
                      max={5}
                      value={editingTestimonial.rating ?? 5}
                      onChange={(e) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          rating: Number(e.target.value),
                        })
                      }
                      className="px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </div>
                  <textarea
                    required
                    rows={3}
                    placeholder="Patient review..."
                    value={editingTestimonial.review_content || ""}
                    onChange={(e) =>
                      setEditingTestimonial({
                        ...editingTestimonial,
                        review_content: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                  <label className="flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={Boolean(editingTestimonial.is_featured)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          const otherFeatured = testimonials.find(
                            (t) => t.id !== editingTestimonial.id && t.is_featured
                          );
                          if (otherFeatured) {
                            notify(
                              `Only 1 testimonial can be featured on the homepage ("${otherFeatured.patient_name}" is currently featured). Untick that one first.`,
                              "err"
                            );
                            return;
                          }
                        }
                        setEditingTestimonial({
                          ...editingTestimonial,
                          is_featured: e.target.checked,
                        });
                      }}
                    />
                    Featured on Homepage (only 1 allowed — enables portrait photo)
                  </label>

                  {editingTestimonial.is_featured && (
                    <CloudinaryUploadField
                      label="Featured Homepage Testimonial Photo"
                      folder="testimonials"
                      value={editingTestimonial.patient_photo_url}
                      publicId={editingTestimonial.patient_photo_public_id}
                      onChange={(url, public_id) =>
                        setEditingTestimonial({
                          ...editingTestimonial,
                          patient_photo_url: url,
                          patient_photo_public_id: public_id,
                        })
                      }
                    />
                  )}
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-full bg-[#1F2428] text-white text-sm font-semibold"
                    >
                      Save Testimonial
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingTestimonial(null)}
                      className="px-5 py-2.5 rounded-full bg-[#F5F6F7] text-sm font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-2xl bg-white border border-[#E5E8EC] p-5 flex justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-sm">{t.patient_name}</p>
                        {t.is_featured && (
                          <span className="px-2 py-0.5 rounded-full bg-[#C7EF54] text-[#181C12] text-[10px] font-bold">
                            Homepage Featured
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5C6570] mt-1">{t.review_content}</p>
                    </div>
                    <div className="flex items-start gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingTestimonial(t);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="p-1.5 rounded-lg bg-[#F5F6F7] hover:bg-[#C7EF54]"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTestimonial(t)}
                        className="text-red-600 p-1.5 h-fit hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. WHATSAPP SETTINGS */}
          {activeTab === "whatsapp" && (
            <div className="space-y-6">
              <form
                onSubmit={saveWhatsappSettings}
                className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="space-y-1 text-xs font-semibold">
                    <span>Clinic WhatsApp Number (with country code, e.g. 919876543210)</span>
                    <input
                      value={whatsapp.whatsapp_number || ""}
                      onChange={(e) =>
                        setWhatsapp({ ...whatsapp, whatsapp_number: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </label>
                  <label className="space-y-1 text-xs font-semibold">
                    <span>WhatsApp CTA Button Label</span>
                    <input
                      value={whatsapp.cta_label || ""}
                      onChange={(e) => setWhatsapp({ ...whatsapp, cta_label: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                    />
                  </label>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold">Default Appointment Message</span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "{{patient_name}}",
                        "{{patient_phone}}",
                        "{{doctor_name}}",
                        "{{treatment_name}}",
                        "{{appointment_date}}",
                        "{{appointment_time}}",
                        "{{clinic_name}}",
                      ].map((v) => (
                        <button
                          key={v}
                          type="button"
                          onClick={() =>
                            setWhatsapp({
                              ...whatsapp,
                              default_appointment_message:
                                (whatsapp.default_appointment_message || "") + " " + v,
                            })
                          }
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#F3FCE3] text-[#5A8F00] font-mono"
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    value={whatsapp.default_appointment_message}
                    onChange={(e) =>
                      setWhatsapp({ ...whatsapp, default_appointment_message: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm font-mono"
                  />
                </div>

                <div className="rounded-xl bg-[#F5F6F7] p-4 text-xs space-y-1">
                  <p className="font-semibold text-[#1F2428]">Live Message Preview:</p>
                  <pre className="whitespace-pre-wrap text-[#5C6570] font-sans">
                    {renderWhatsAppTemplate(whatsapp.default_appointment_message, {
                      patient_name: "Sample Patient",
                      patient_phone: "+91 98765 43210",
                      doctor_name: doctors[0]?.name || "Specialist",
                      treatment_name: treatments[0]?.name || "Dental Consultation",
                      appointment_date: "2026-12-20",
                      appointment_time: "10:30 AM",
                      clinic_name: settings.clinic_name,
                    })}
                  </pre>
                </div>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={whatsapp.is_enabled}
                    onChange={(e) => setWhatsapp({ ...whatsapp, is_enabled: e.target.checked })}
                  />
                  Enable WhatsApp Click-to-Chat Integration
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
                >
                  <Save className="w-4 h-4" /> Save WhatsApp Settings
                </button>
              </form>

              {/* Approved Meta Templates */}
              <form
                onSubmit={addWhatsappTemplate}
                className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-4"
              >
                <h3 className="font-bold text-sm">Meta-Approved Cloud API Templates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    placeholder="Approved Template Name"
                    value={newTemplate.name}
                    onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                    className="px-3 py-2 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                  <input
                    placeholder="Template Body Preview"
                    value={newTemplate.body_preview}
                    onChange={(e) =>
                      setNewTemplate({ ...newTemplate, body_preview: e.target.value })
                    }
                    className="px-3 py-2 rounded-xl border border-[#E5E8EC] text-sm sm:col-span-2"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-full bg-[#1F2428] text-white text-xs font-semibold"
                >
                  Register Approved Template
                </button>
                <div className="space-y-2 pt-2">
                  {templates.map((tpl) => (
                    <div
                      key={tpl.id}
                      className="p-3 rounded-xl bg-[#F5F6F7] flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-bold">{tpl.name}</p>
                        <p className="text-[#5C6570]">{tpl.body_preview}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-[#F3FCE3] text-[#5A8F00] font-semibold">
                        {tpl.meta_status}
                      </span>
                    </div>
                  ))}
                </div>
              </form>
            </div>
          )}

          {/* 9. WEBSITE SETTINGS */}
          {activeTab === "settings" && (
            <form
              onSubmit={saveWebsiteSettings}
              className="rounded-2xl bg-white border border-[#E5E8EC] p-6 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 text-xs font-semibold">
                  <span>Clinic Name</span>
                  <input
                    value={settings.clinic_name}
                    onChange={(e) => setSettings({ ...settings, clinic_name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Tagline</span>
                  <input
                    value={settings.tagline || ""}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Primary Number (WhatsApp)</span>
                  <input
                    placeholder="e.g. 919876543210"
                    value={settings.whatsapp_number || ""}
                    onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Secondary Number (Normal Call)</span>
                  <input
                    placeholder="e.g. +91 98765 43210"
                    value={settings.primary_phone || ""}
                    onChange={(e) => setSettings({ ...settings, primary_phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Email</span>
                  <input
                    value={settings.email || ""}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Opening Hours</span>
                  <input
                    value={settings.opening_hours || ""}
                    onChange={(e) => setSettings({ ...settings, opening_hours: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Google Maps Link</span>
                  <input
                    value={settings.google_maps_url || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, google_maps_url: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Google Map Embed URL (shown on Book Page)</span>
                  <input
                    placeholder="https://www.google.com/maps/embed?pb=..."
                    value={settings.google_maps_embed_url || ""}
                    onChange={(e) =>
                      setSettings({ ...settings, google_maps_embed_url: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-semibold">
                <span>Clinic Address</span>
                <input
                  value={settings.address || ""}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                />
              </label>

              <CloudinaryUploadField
                label="Clinic Logo (Cloudinary)"
                folder="branding"
                value={settings.logo_url}
                publicId={settings.logo_public_id}
                onChange={(url, public_id) =>
                  setSettings({
                    ...settings,
                    logo_url: url || "/images/mt-logo.png",
                    logo_public_id: public_id,
                  })
                }
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1 text-xs font-semibold">
                  <span>SEO Title</span>
                  <input
                    value={settings.seo_title}
                    onChange={(e) => setSettings({ ...settings, seo_title: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Copyright Text</span>
                  <input
                    value={settings.copyright_text || ""}
                    onChange={(e) => setSettings({ ...settings, copyright_text: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-semibold">
                <span>SEO Meta Description</span>
                <textarea
                  rows={2}
                  value={settings.seo_description}
                  onChange={(e) => setSettings({ ...settings, seo_description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#E5E8EC]">
                <label className="space-y-1 text-xs font-semibold">
                  <span>Instagram URL (shown in Footer)</span>
                  <input
                    placeholder="https://instagram.com/yourclinic"
                    value={settings.social_links?.instagram || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social_links: { ...settings.social_links, instagram: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Facebook URL</span>
                  <input
                    placeholder="https://facebook.com/yourclinic"
                    value={settings.social_links?.facebook || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social_links: { ...settings.social_links, facebook: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>LinkedIn URL</span>
                  <input
                    placeholder="https://linkedin.com/company/yourclinic"
                    value={settings.social_links?.linkedin || ""}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        social_links: { ...settings.social_links, linkedin: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E5E8EC] text-sm"
                  />
                </label>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#E5E8EC]">
                <p className="text-xs font-bold">Navigation Menu Visibility</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {navigation.map((nav) => (
                    <div
                      key={nav.id}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#F5F6F7] text-xs"
                    >
                      <input
                        value={nav.label}
                        onChange={(e) =>
                          setNavigation((prev) =>
                            prev.map((n) => (n.id === nav.id ? { ...n, label: e.target.value } : n))
                          )
                        }
                        className="bg-transparent font-semibold focus:outline-none"
                      />
                      <input
                        type="checkbox"
                        checked={nav.is_visible}
                        onChange={(e) =>
                          setNavigation((prev) =>
                            prev.map((n) =>
                              n.id === nav.id ? { ...n, is_visible: e.target.checked } : n
                            )
                          )
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#A8E62D] text-[#14171A] text-sm font-semibold"
              >
                <Save className="w-4 h-4" /> Save Website Settings
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Appointment View Details Popup Modal */}
      {viewingAppointment && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-[24px] bg-white border border-[#E5E8EC] p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F4FBE3] text-[#4A5E00] text-xs font-semibold capitalize">
                  {viewingAppointment.status}
                </span>
                <h3 className="text-xl font-bold text-[#181C12] mt-2">
                  {viewingAppointment.patient_name}
                </h3>
                <p className="text-sm text-[#52525b]">{viewingAppointment.patient_phone}</p>
              </div>
              <button
                type="button"
                onClick={() => setViewingAppointment(null)}
                className="p-2 rounded-full bg-[#f5f5f5] hover:bg-[#e5e7eb] text-[#181C12]"
                aria-label="Close appointment details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-[#F5F6F7] p-4 space-y-3 text-sm divide-y divide-[#E5E8EC]">
              <div className="flex justify-between gap-4 pb-2">
                <span className="text-[#5C6570]">Treatment(s)</span>
                <span className="font-semibold text-right text-[#181C12]">
                  {viewingAppointment.treatment_name_snapshot || "General Consultation"}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2 pb-2">
                <span className="text-[#5C6570]">Preferred Doctor</span>
                <span className="font-semibold text-right text-[#181C12]">
                  {viewingAppointment.doctor_name_snapshot || "Any Available Specialist"}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2 pb-2">
                <span className="text-[#5C6570]">Preferred Slot</span>
                <span className="font-semibold text-right text-[#181C12]">
                  {viewingAppointment.preferred_date} · {viewingAppointment.preferred_time}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-2 pb-2">
                <span className="text-[#5C6570]">Booked On</span>
                <span className="font-semibold text-right text-[#181C12]">
                  {viewingAppointment.created_at
                    ? new Date(viewingAppointment.created_at).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "—"}
                </span>
              </div>
              <div className="pt-2 space-y-1">
                <span className="text-[#5C6570] block">Place / Additional Message</span>
                <p className="text-[#181C12] whitespace-pre-line leading-relaxed">
                  {viewingAppointment.message || "No additional notes provided."}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              {(() => {
                const msg = renderWhatsAppTemplate(whatsapp.confirmation_message, {
                  patient_name: viewingAppointment.patient_name,
                  patient_phone: viewingAppointment.patient_phone,
                  doctor_name: viewingAppointment.doctor_name_snapshot || "our specialist",
                  treatment_name:
                    viewingAppointment.treatment_name_snapshot || "Dental Consultation",
                  appointment_date: viewingAppointment.preferred_date,
                  appointment_time: viewingAppointment.preferred_time,
                  clinic_name: settings.clinic_name,
                });
                const url = buildWhatsAppClickToChatUrl(viewingAppointment.patient_phone, msg);
                return url ? (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C7EF54] text-[#181C12] text-sm font-semibold hover:bg-[#B8E342]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message on WhatsApp
                  </a>
                ) : null;
              })()}
              <button
                type="button"
                onClick={() => setViewingAppointment(null)}
                className="px-5 py-2.5 rounded-full bg-[#181C12] text-white text-sm font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Website-Styled Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-[24px] bg-white border border-[#E5E8EC] p-6 sm:p-7 shadow-2xl space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[#181C12]">{deleteConfirm.title}</h3>
                <p className="text-sm text-[#52525b] leading-relaxed">{deleteConfirm.message}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteConfirm(null)}
                className="px-5 py-2.5 rounded-full bg-[#f5f5f5] hover:bg-[#e5e7eb] text-[#181C12] text-sm font-semibold transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={async () => {
                  setIsDeleting(true);
                  try {
                    await deleteConfirm.onConfirm();
                    setDeleteConfirm(null);
                  } finally {
                    setIsDeleting(false);
                  }
                }}
                className="px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
